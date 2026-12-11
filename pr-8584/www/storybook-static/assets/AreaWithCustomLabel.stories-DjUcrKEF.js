import{R as r}from"./iframe-BWevS_TS.js";import{R as c}from"./zIndexSlice-DG8K53HJ.js";import{C as d}from"./ComposedChart-Bc1aOZtZ.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DZGlIF4v.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BPdx5XS0.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-pXEDhFJ4.js";import"./index-Crgmincx.js";import"./index-BmkroOeY.js";import"./RechartsWrapper-D1ytBsdG.js";import"./axisSelectors-D8B5ult-.js";import"./polarAxisSelectors-B8CbKkkI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-mFe1MuNo.js";import"./index-CIzUMCg5.js";import"./renderedTicksSlice-OiutOfMP.js";import"./index-C7741B9s.js";import"./fillDefinitions-DNSYyZx_.js";import"./CartesianChart-C3Ixkxoa.js";import"./chartDataContext-BgMqUNJw.js";import"./CategoricalChart-CXfN0p8Q.js";import"./getRadiusAndStrokeWidthFromDot-B5koWCJZ.js";import"./Layer-1eodbSP9.js";import"./dataEntryStyles-Da-oL8hN.js";import"./Label-vyM9HoKP.js";import"./Text-bBLBVtCi.js";import"./ZIndexLayer-DuGq1c5M.js";import"./ActivePoints-BbX7xMR9.js";import"./Dot-2S3QW1nT.js";import"./types-B6ki1BYM.js";import"./activeStyles-BG5QYXNK.js";import"./useAnimationId-kJe4Q-Qc.js";import"./Symbols-Bf8aFiWX.js";import"./symbol-Cb1CAbb7.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-z1Bsj6eT.js";import"./ActiveShapeUtils-DnUjUbfs.js";import"./Curve-02k30vdm.js";import"./step-BtHg_Zm_.js";import"./useEffectiveDataKey-Bh6VsBT0.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
