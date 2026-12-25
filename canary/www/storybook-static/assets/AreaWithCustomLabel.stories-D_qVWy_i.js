import{R as r}from"./iframe-C0RgW427.js";import{R as c}from"./zIndexSlice-CDxFT96B.js";import{C as d}from"./ComposedChart-Cd7Gy0-5.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BFg7CSZx.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bm9EDPrF.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CX7cMtzg.js";import"./index-J38JHZG4.js";import"./index-BEJrFt9k.js";import"./RechartsWrapper-_XGaZafQ.js";import"./axisSelectors-BPs_fBGM.js";import"./polarAxisSelectors-C8yAfnrv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CaHZ8VSp.js";import"./index-DtWG8i4l.js";import"./renderedTicksSlice-BP1heSxi.js";import"./index-9duckaeO.js";import"./fillDefinitions-DNI4gM3d.js";import"./CartesianChart-BSMK4rjf.js";import"./chartDataContext-GTrDyuVZ.js";import"./CategoricalChart-DRp3tvbW.js";import"./useIsDotOffScreen-DoBAHQ3_.js";import"./dataEntryStyles-DFlupJa-.js";import"./Label-q7zZakHd.js";import"./Text-B9VEHgzO.js";import"./ZIndexLayer-GycduJBq.js";import"./Layer-CMaqN6uA.js";import"./ActivePoints-DCXE1CY9.js";import"./Dot-4c3k0KJ5.js";import"./types-2epqA8Gf.js";import"./Symbols-DXIUVT2i.js";import"./symbol-CemGHbzk.js";import"./path-BBMZd4YL.js";import"./activeStyles-DtBJDYEF.js";import"./useAnimationId-BXEBwY9z.js";import"./SetGraphicalItem-DilKp3fX.js";import"./ActiveShapeUtils-CB2Yi_0P.js";import"./Curve-D-QKRAyl.js";import"./step-BtH6EWzr.js";import"./useEffectiveDataKey-6UU6eLtC.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
