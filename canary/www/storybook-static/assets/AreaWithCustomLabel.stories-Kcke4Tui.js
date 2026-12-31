import{R as r}from"./iframe-Bow5URDp.js";import{R as c}from"./zIndexSlice-4LtEBL3G.js";import{C as d}from"./ComposedChart-Bx_7FYy5.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CPJbEXP7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Opb9jdW2.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-AYy3LSko.js";import"./index-CBRkud_o.js";import"./index-BXc8X2xP.js";import"./RechartsWrapper-CxTpru01.js";import"./axisSelectors-GhFqvxCH.js";import"./viewport-G0s3x76o.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-xLH10JPE.js";import"./index-DrTZG2Lp.js";import"./renderedTicksSlice-DxGJelBB.js";import"./index-BTD9yWSb.js";import"./fillDefinitions-aX1GEwqr.js";import"./CartesianChart-FdqIztZG.js";import"./chartDataContext-kdnKOsIq.js";import"./CategoricalChart-gsKXuRHX.js";import"./once-Cymp7K-m.js";import"./Layer-b_A2lUDj.js";import"./dataEntryStyles-DkRB6ob1.js";import"./Label-iWtLBzh8.js";import"./Text-CQXbbK7g.js";import"./ZIndexLayer-B__Yo06c.js";import"./ActivePoints-Bd906jlr.js";import"./Dot-CkCLzXFD.js";import"./types-B-zyuK0O.js";import"./Symbols-D5fAjuXq.js";import"./symbol-CVD5Na8X.js";import"./path-BBMZd4YL.js";import"./activeStyles-CL6yLh77.js";import"./useAnimationId-CiHz7TpG.js";import"./SetGraphicalItem-Dko9zOoL.js";import"./useIsDotOffScreen-DJLqHkt5.js";import"./zoomAnimationRegistry-DNVT_S_f.js";import"./ActiveShapeUtils-C9DHHh8u.js";import"./Curve-DI8OE1dR.js";import"./step-D9p56-6E.js";import"./useEffectiveDataKey-CMTcyPXo.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
