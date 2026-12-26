import{R as r}from"./iframe-Bgj4at4F.js";import{R as c}from"./zIndexSlice-u8ZIlwen.js";import{C as d}from"./ComposedChart-BnWG3TGS.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-afqKwx5m.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DAyv3K1w.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BACapvj0.js";import"./index-DYk5A3D5.js";import"./index-BjyijXbq.js";import"./RechartsWrapper-BEZ-Wmag.js";import"./axisSelectors-DN6JPRO7.js";import"./polarAxisSelectors-C6sbGXlA.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-yaoyW1mg.js";import"./index-BQeuJ9cU.js";import"./renderedTicksSlice-DbQ_tojj.js";import"./index-mpV7nhNA.js";import"./fillDefinitions-BrNxpnxz.js";import"./CartesianChart-BTUitnaf.js";import"./chartDataContext-CN1ytR4V.js";import"./CategoricalChart-BbQRJscl.js";import"./once-Cymp7K-m.js";import"./Layer-CMxgPNq9.js";import"./dataEntryStyles-BXFG5mdI.js";import"./Label-C67ytEcV.js";import"./Text-ff-xIzoB.js";import"./ZIndexLayer-UOpz8Qct.js";import"./ActivePoints-c_7aY7Mo.js";import"./Dot-DNArOqA0.js";import"./types-DJkedUzp.js";import"./Symbols-BNDoJlWQ.js";import"./symbol-CGN_RRTw.js";import"./path-BBMZd4YL.js";import"./activeStyles-CoDN-nuA.js";import"./useAnimationId-CtRPExwq.js";import"./SetGraphicalItem-L6OcSY8l.js";import"./useIsDotOffScreen-BU-hM9Cy.js";import"./zoomAnimationRegistry-D07PK0xZ.js";import"./ActiveShapeUtils-CjU5FxJ9.js";import"./Curve-BlKpQXLB.js";import"./step-BQ_8xeTq.js";import"./useEffectiveDataKey-B2nzJqqd.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
