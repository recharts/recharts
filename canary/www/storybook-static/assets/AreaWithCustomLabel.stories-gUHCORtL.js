import{R as r}from"./iframe-C-T4iXIq.js";import{R as c}from"./zIndexSlice-OeY4egto.js";import{C as d}from"./ComposedChart-DnXc9wan.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-C5bjxIPz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cegz2Mip.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-C48PnOmm.js";import"./index-Cz7hdPIF.js";import"./index-DeBWm_Jz.js";import"./RechartsWrapper-CXy24G8O.js";import"./axisSelectors-Bzq4z5Ia.js";import"./polarAxisSelectors-CyM-Qa5u.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BvXiNdFa.js";import"./index-3dJl6oyJ.js";import"./index-Cm4OMQnl.js";import"./renderedTicksSlice-BNi4GYX_.js";import"./index-D5x_492X.js";import"./fillDefinitions-CmYwYQB0.js";import"./CartesianChart-CGm55Fdi.js";import"./chartDataContext-c38AbvjC.js";import"./CategoricalChart-DAImXQ5P.js";import"./getRadiusAndStrokeWidthFromDot-Cuy2xAxA.js";import"./Layer-CM56TElF.js";import"./dataEntryStyles-UDWDgneh.js";import"./Label-CRUuRLyQ.js";import"./Text-Dz3u7fH_.js";import"./ZIndexLayer-zOAXT7Uv.js";import"./ActivePoints-BzjVrfz0.js";import"./Dot-RmnDUBlH.js";import"./types-IjEUC93m.js";import"./activeStyles-Db3OfZNe.js";import"./useAnimationId-CNFxS5Q_.js";import"./Symbols-DTimP2h_.js";import"./symbol-CKODqStz.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CSnxZBV5.js";import"./ActiveShapeUtils-fhmi984_.js";import"./Curve-DgR0EfXl.js";import"./step-DtrhuG3-.js";import"./useZoomAwareAnimation-CXbE0FQ8.js";import"./useEffectiveDataKey-B3vIXMnQ.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
