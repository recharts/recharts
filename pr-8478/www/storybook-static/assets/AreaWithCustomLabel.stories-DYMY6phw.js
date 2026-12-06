import{R as r}from"./iframe-ChkOjVo1.js";import{R as c}from"./zIndexSlice-B5qPy-HU.js";import{C as d}from"./ComposedChart-BlvBSE1b.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-D-GtYR0q.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ca3O8AjA.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BAIYnOg6.js";import"./index-DPDj6d14.js";import"./index-H0NdMV2N.js";import"./RechartsWrapper-BZvmXymE.js";import"./axisSelectors-CZ-kxmSp.js";import"./polarAxisSelectors-BGlbFgQC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bet9mRpx.js";import"./index-Bqt61pMX.js";import"./index-DnEmlp4P.js";import"./renderedTicksSlice-CtxvbLR8.js";import"./index-CgkFDrKP.js";import"./fillDefinitions-CzowOK6Z.js";import"./CartesianChart-CAa7cVUP.js";import"./chartDataContext-CxJv8uUQ.js";import"./CategoricalChart-B6d7mTJM.js";import"./getRadiusAndStrokeWidthFromDot-DLcBzzKU.js";import"./Layer-B8osybbB.js";import"./dataEntryStyles-BL9EraQi.js";import"./Label-qTcsspJg.js";import"./Text-C9Up6lBM.js";import"./ZIndexLayer-DvDVjHuZ.js";import"./ActivePoints-B3AB0fH_.js";import"./Dot-DBLbWSLf.js";import"./types-D9-Ld5Gu.js";import"./activeStyles-D0gk6oxA.js";import"./useAnimationId-DjPSVErI.js";import"./Symbols-C7hxtaPN.js";import"./symbol-T9dmNZU2.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-NA4Iy81E.js";import"./ActiveShapeUtils-TItXN5zQ.js";import"./Curve-CsGDquzK.js";import"./step-D6W8sHvW.js";import"./useZoomAwareAnimation-CD5qWXpd.js";import"./useEffectiveDataKey-DYBQo0jT.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
