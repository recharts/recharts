import{R as r}from"./iframe-Bhv6Ivh7.js";import{R as c}from"./zIndexSlice-BGSrxzSL.js";import{C as d}from"./ComposedChart-duUY7vTW.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-D7nqKttO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Tf2BE905.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BGvj3TY7.js";import"./index-C3D7TXBy.js";import"./index-CHwuv0yx.js";import"./RechartsWrapper-n7CwVPln.js";import"./axisSelectors-Dm9VYkR7.js";import"./polarAxisSelectors-Cru3LNIP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DflXTVq6.js";import"./index-CeZtjNrb.js";import"./index-B9u6GPar.js";import"./renderedTicksSlice-DaEfy1Xx.js";import"./index-4biOgprN.js";import"./fillDefinitions-Ny-dxqLg.js";import"./CartesianChart-dY9s-Snj.js";import"./chartDataContext-DGESNEbp.js";import"./CategoricalChart-CU7aXLtC.js";import"./getRadiusAndStrokeWidthFromDot-BTS9pPd4.js";import"./Layer-BbisCJki.js";import"./dataEntryStyles-CXtKz3Gs.js";import"./Label-vTO5h2mE.js";import"./Text-D09zj_Nf.js";import"./ZIndexLayer-DjHEC3xF.js";import"./ActivePoints-B8E0qZ8o.js";import"./Dot-gvqvg3Ii.js";import"./types-PXk-_FJK.js";import"./activeStyles-2a5MoTqI.js";import"./useAnimationId-ChmYqMUR.js";import"./Symbols-CMIaj3RX.js";import"./symbol-Cg9NAZdQ.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-Dr1MNmyO.js";import"./ActiveShapeUtils-GVehEF75.js";import"./Curve-Btivpzec.js";import"./step-BXPUqF_9.js";import"./useZoomAwareAnimation-D5YwYzFV.js";import"./useEffectiveDataKey-CcQwfML6.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
