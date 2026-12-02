import{R as r}from"./iframe-B5gDZdJ6.js";import{R as c}from"./zIndexSlice-De0UEb4i.js";import{C as d}from"./ComposedChart-BnIIfWcD.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BrYZl9kf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-JGlHDO4Q.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BUdo2QxC.js";import"./index-Cvl1rCzQ.js";import"./index-_KTIbN_h.js";import"./RechartsWrapper-DmRWmWa4.js";import"./axisSelectors-PqraCkCz.js";import"./polarAxisSelectors-DwR4aeS8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CusdIQBF.js";import"./index-DxdHSYSM.js";import"./index-Bdfz6LW7.js";import"./renderedTicksSlice-ytPcz_9b.js";import"./index-B4BILKb8.js";import"./fillDefinitions-Bwl4qz_p.js";import"./CartesianChart-JbdPMehB.js";import"./chartDataContext-P8X1kP1S.js";import"./CategoricalChart-DPybnxpq.js";import"./getRadiusAndStrokeWidthFromDot-DFWe4ywb.js";import"./Layer-BmyQDs10.js";import"./dataEntryStyles-BBiDz2Wp.js";import"./Label-CvS1scfC.js";import"./Text-CHmMZPD5.js";import"./ZIndexLayer-D4cNCNlC.js";import"./ActivePoints-NcEWc2IP.js";import"./Dot-xBXxGPnU.js";import"./types-CoQ-r3jI.js";import"./activeStyles-BJXYNeHf.js";import"./useAnimationId-Bo8K4May.js";import"./Symbols-CD7OAcdg.js";import"./symbol-CNmvlEba.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DvG7pfje.js";import"./ActiveShapeUtils-xEZaao2I.js";import"./Curve-pR5eYFex.js";import"./step-FJqD-u-p.js";import"./useZoomAwareAnimation-D9CWBFDf.js";import"./useEffectiveDataKey-NCvVgOOs.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
