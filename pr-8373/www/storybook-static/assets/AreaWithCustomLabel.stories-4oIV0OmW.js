import{R as r}from"./iframe-YL_PP-H5.js";import{R as c}from"./zIndexSlice-o_Jl1Ctz.js";import{C as d}from"./ComposedChart-DofSlwCY.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CReB7LWz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B0tSW02r.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DNbf2XK8.js";import"./index-CjpWKSVx.js";import"./index-D6wf5sSY.js";import"./RechartsWrapper-BOOiVFMR.js";import"./axisSelectors-Dw_Mz6Hu.js";import"./polarAxisSelectors-D02YtfXO.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DJbSUCWJ.js";import"./index-Dbh-3tEP.js";import"./index-BNsGIccR.js";import"./renderedTicksSlice-CPkPmtwf.js";import"./index-oIggyM64.js";import"./fillDefinitions-DaFeBWfD.js";import"./CartesianChart-Bp-JkeVK.js";import"./chartDataContext-DQuQmbIQ.js";import"./CategoricalChart-CsCSFqJf.js";import"./getRadiusAndStrokeWidthFromDot-B05c-6Xy.js";import"./Layer-A6O24vVi.js";import"./dataEntryStyles-htO4cNd7.js";import"./Label-CG-lSyxE.js";import"./Text-DpYX2Y7U.js";import"./ZIndexLayer-GPN48Rn9.js";import"./ActivePoints-EAka79GY.js";import"./Dot-8PDsIlUS.js";import"./types-BFtAwCKs.js";import"./activeStyles-CwMfwsK0.js";import"./useAnimationId-JZiSQk5y.js";import"./Symbols-CS6I9NHa.js";import"./symbol-BxcplN43.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DoVSHjTh.js";import"./ActiveShapeUtils-Cp55-W_J.js";import"./Curve-CpaufJAs.js";import"./step-CEd-fObd.js";import"./useZoomAwareAnimation-CjB_oD6F.js";import"./useEffectiveDataKey-DNdBFgb_.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <Area dataKey="y" isAnimationActive={false} label={renderLabel} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,pt as __namedExportsOrder,at as default};
