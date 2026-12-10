import{R as r}from"./iframe-ClcNgFTC.js";import{R as c}from"./zIndexSlice-D233-VNj.js";import{C as d}from"./ComposedChart-DjPDYPxP.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BpgPXVHb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CKCRfi8N.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-qbKRCG9A.js";import"./index-DvFSo5ex.js";import"./index-BzE-vFwU.js";import"./RechartsWrapper-Bl6Lkyte.js";import"./axisSelectors-zxMaK5W6.js";import"./polarAxisSelectors-BZaznLRW.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CBHX-s7o.js";import"./index-CdbA7dA8.js";import"./renderedTicksSlice-CXmbDB1A.js";import"./index-Dg-K2FGP.js";import"./fillDefinitions-BEWpEGBq.js";import"./CartesianChart-N_KtqU3o.js";import"./chartDataContext-B2QIWOHQ.js";import"./CategoricalChart-C2Cb2kLj.js";import"./getRadiusAndStrokeWidthFromDot-DNsLqDTA.js";import"./Layer-CatI_X8K.js";import"./dataEntryStyles-BVXJ88qW.js";import"./Label-CXVJS4Fl.js";import"./Text-CDlRKyU_.js";import"./ZIndexLayer-BlhjkUD_.js";import"./ActivePoints-DG4mzg1J.js";import"./Dot-DfgM3xKP.js";import"./types-BVUn1IMf.js";import"./activeStyles-BxjK7hs-.js";import"./useAnimationId-CFCIrllZ.js";import"./Symbols-CACwGWvj.js";import"./symbol-CpI2OFMx.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-ClT7COTO.js";import"./ActiveShapeUtils-JkULlDZa.js";import"./Curve-D_ZZSaf4.js";import"./step-BuDUCLZt.js";import"./useEffectiveDataKey-BnQ73eu9.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,mt as __namedExportsOrder,at as default};
