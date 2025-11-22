"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, FileSpreadsheet, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function DiscountUploader() {
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile && selectedFile.name.endsWith(".csv")) {
      setFile(selectedFile)
      setSuccess(false)
    }
  }

  const handleUpload = async () => {
    if (!file) return

    setUploading(true)

    // Simular proceso de carga
    setTimeout(() => {
      console.log("[v0] Archivo CSV cargado:", file.name)
      setUploading(false)
      setSuccess(true)
      setFile(null)
    }, 2000)
  }

  return (
    <Card className="border-border">
      <CardHeader className="border-b border-border">
        <CardTitle className="text-xl font-semibold text-foreground flex items-center gap-2">
          <Upload className="w-5 h-5 text-blue-600" />
          Cargar Archivo de Descuentos
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-4">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              El archivo CSV debe contener las columnas: <strong>número_línea</strong> e <strong>importe</strong>
            </AlertDescription>
          </Alert>

          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
            <input type="file" accept=".csv" onChange={handleFileChange} className="hidden" id="csv-upload" />
            <label htmlFor="csv-upload" className="cursor-pointer">
              <div className="flex flex-col items-center gap-2">
                <FileSpreadsheet className="w-12 h-12 text-muted-foreground" />
                <p className="text-sm font-medium text-foreground">
                  {file ? file.name : "Haz clic para seleccionar un archivo CSV"}
                </p>
                <p className="text-xs text-muted-foreground">o arrastra y suelta aquí</p>
              </div>
            </label>
          </div>

          {file && (
            <Button onClick={handleUpload} disabled={uploading} className="w-full gap-2">
              <Upload className="w-4 h-4" />
              {uploading ? "Procesando..." : "Cargar Descuentos"}
            </Button>
          )}

          {success && (
            <Alert className="bg-emerald-50 border-emerald-200 dark:bg-emerald-950/20 dark:border-emerald-900">
              <AlertDescription className="text-emerald-700 dark:text-emerald-400">
                ¡Archivo cargado exitosamente! Los descuentos han sido procesados.
              </AlertDescription>
            </Alert>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
