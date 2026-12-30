import{R as r}from"./iframe-DZDrvK1Y.js";import{R as c}from"./zIndexSlice-M9ttmtYv.js";import{C as d}from"./ComposedChart-DFT77fG0.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CnFydz2I.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-gZDdDty1.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DbR9P35n.js";import"./index-DOAdxZIu.js";import"./index-CDhxNIcc.js";import"./RechartsWrapper-sJd4hLh1.js";import"./axisSelectors-DSyEGM1L.js";import"./viewport-B_ptTlOF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BzggtNDS.js";import"./index-BsVsIUvO.js";import"./renderedTicksSlice-Ciee5RmD.js";import"./index-W3y_eYZb.js";import"./fillDefinitions-CMD7IYRc.js";import"./CartesianChart-O4Iez95R.js";import"./chartDataContext-Cca0MUUv.js";import"./CategoricalChart-CzmtS6_o.js";import"./once-Cymp7K-m.js";import"./Layer-QzFbAs49.js";import"./dataEntryStyles-D4dlx2Ib.js";import"./Label-DdB4EfG3.js";import"./Text-Atd89saA.js";import"./ZIndexLayer-CTA7nHod.js";import"./ActivePoints-BZlDUTis.js";import"./Dot-B781q8Oh.js";import"./types-OF_kbAfo.js";import"./Symbols-CgbP8c73.js";import"./symbol-hotfgpRx.js";import"./path-BBMZd4YL.js";import"./activeStyles-BPmpmTie.js";import"./useAnimationId-DOo5RkaZ.js";import"./SetGraphicalItem-BE9nfXjJ.js";import"./useIsDotOffScreen-DcgD8lsS.js";import"./zoomAnimationRegistry-Dg4yrkfi.js";import"./ActiveShapeUtils-DG7Y5s1H.js";import"./Curve-3Fw4h0Gh.js";import"./step-87Npeaze.js";import"./useEffectiveDataKey-BUxooJfo.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,st as __namedExportsOrder,pt as default};
