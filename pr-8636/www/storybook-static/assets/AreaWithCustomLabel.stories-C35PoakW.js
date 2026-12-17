import{R as r}from"./iframe-DzGq_DUr.js";import{R as c}from"./zIndexSlice-D0SO8wn-.js";import{C as d}from"./ComposedChart-CkFsloaY.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BxPr05jk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BIviZX7W.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bck64nYe.js";import"./index-BsBYsmoT.js";import"./index-GsOOv5F7.js";import"./RechartsWrapper-Ce8_1rUF.js";import"./axisSelectors-0MwBcBSj.js";import"./polarAxisSelectors-CJ2j7UUg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D3oux8su.js";import"./index-B788UiK1.js";import"./renderedTicksSlice-BN7vor1p.js";import"./index-DipBnGfM.js";import"./fillDefinitions-DjR9qchy.js";import"./CartesianChart-Y3FLkjMh.js";import"./chartDataContext-D1JH_n6K.js";import"./CategoricalChart-DAJ9dhot.js";import"./getMaxDotSize-fMLTzFJi.js";import"./dataEntryStyles-C_NhFzPC.js";import"./Label-DXeT-eqt.js";import"./Text-DjVHvhK4.js";import"./ZIndexLayer-Bl4d7DWe.js";import"./Layer-CDn-xHBY.js";import"./ActivePoints-DrpggTYS.js";import"./Dot-MYxiD7km.js";import"./types-BJ7ltILu.js";import"./Symbols-Bfrfaad6.js";import"./symbol-Bc-tfAm1.js";import"./path-BBMZd4YL.js";import"./activeStyles-CLOM7r5U.js";import"./useAnimationId-ii_Rf6Nq.js";import"./SetGraphicalItem-LVqpeago.js";import"./ActiveShapeUtils-BGrMazsM.js";import"./Curve-TDcXrb3W.js";import"./step-DvKIzDvM.js";import"./useEffectiveDataKey-DUMFOcy8.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
