import{R as r}from"./iframe-ieYBWTn6.js";import{R as c}from"./zIndexSlice-pqhXpRLi.js";import{C as d}from"./ComposedChart-BTbKSRWG.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CFtjOlNa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BCmnxFMc.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-CHCdqMSX.js";import"./index-A8M7zU8Q.js";import"./index-ByBvgXaf.js";import"./RechartsWrapper-DbX1ILWm.js";import"./axisSelectors-8_m_deUC.js";import"./polarAxisSelectors-DutgliCu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DEYZTl1e.js";import"./index-CboyX24T.js";import"./renderedTicksSlice-CXsOVUZ5.js";import"./index-hiAskVMN.js";import"./fillDefinitions-B0Rbvc-a.js";import"./CartesianChart-DPlMYqeS.js";import"./chartDataContext-6dY60kkl.js";import"./CategoricalChart-D_oCqT60.js";import"./getRadiusAndStrokeWidthFromDot-DXka_Cwe.js";import"./Layer-D314bt9I.js";import"./dataEntryStyles-Dx0xFJWQ.js";import"./Label-CaXWeTAD.js";import"./Text-CpKDO70S.js";import"./ZIndexLayer-DIeNs9T1.js";import"./ActivePoints-CzfFGlPJ.js";import"./Dot-C04efP18.js";import"./types-BbIMOpzU.js";import"./activeStyles-CT3cOusV.js";import"./useAnimationId-StBRDMOK.js";import"./Symbols-CnQNREmm.js";import"./symbol-tp9ePVaP.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CEn_gzGV.js";import"./ActiveShapeUtils-DLAsND50.js";import"./Curve-B5D59iUy.js";import"./step-D7BnBMK1.js";import"./useZoomAwareAnimation-CePj-01b.js";import"./useEffectiveDataKey-B9nV70rL.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
