import{R as r}from"./iframe-BlHu0135.js";import{R as c}from"./zIndexSlice-Ba7c4Jns.js";import{C as d}from"./ComposedChart-CQwy0_uY.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CB5omqeZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BcSnRbuN.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Cd4WipSG.js";import"./index-B_EQXDUV.js";import"./index-D2_ZpcBo.js";import"./RechartsWrapper-DGBuxDy9.js";import"./axisSelectors-BiwRCxwi.js";import"./polarAxisSelectors-DLbI0tRJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BwuF3ZRU.js";import"./index-xsBDTeCC.js";import"./index-CvqWRl12.js";import"./renderedTicksSlice-3HoBmwSM.js";import"./index-CpLZTgc0.js";import"./fillDefinitions-WuD73wxd.js";import"./CartesianChart-QrXcP8to.js";import"./chartDataContext-BYvMVvdd.js";import"./CategoricalChart-Cj92lbCL.js";import"./getRadiusAndStrokeWidthFromDot-uJ0dg6xN.js";import"./Layer-DWT2iXSu.js";import"./dataEntryStyles-C6m59olP.js";import"./Label-CsKC_4BR.js";import"./Text-Bn1JWf1L.js";import"./ZIndexLayer-BlmC74IV.js";import"./ActivePoints-ChaJYnJ0.js";import"./Dot-CmrpLDc5.js";import"./types-CyQvDS7-.js";import"./activeStyles-DItxUczd.js";import"./useAnimationId-bf63GnmC.js";import"./Symbols-DO0q3A5g.js";import"./symbol-BqQaDb1S.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BSa8lGUR.js";import"./ActiveShapeUtils-CuinnI7K.js";import"./Curve-DVvh-IP3.js";import"./step-Bqp0A582.js";import"./useZoomAwareAnimation-Bsw6Ylea.js";import"./useEffectiveDataKey-CKHowKCW.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
