import{R as r}from"./iframe-BLshPbUe.js";import{R as c}from"./zIndexSlice-DBHjarMw.js";import{C as d}from"./ComposedChart-B2MPJo8i.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-C9DEx6xV.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BUxpMbBo.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BlE1bh-7.js";import"./index-DAHkcMbD.js";import"./index-7kK9BJ-G.js";import"./RechartsWrapper-VGui9LlZ.js";import"./axisSelectors-Bw8Rxqew.js";import"./polarAxisSelectors-DG7qWJhz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CB2lyroi.js";import"./index-BmVAm137.js";import"./renderedTicksSlice-Dk2yr3c4.js";import"./index-CVOaKp7R.js";import"./fillDefinitions-BXs9Z_mN.js";import"./CartesianChart-Bcotk8SQ.js";import"./chartDataContext-j8ZlabqU.js";import"./CategoricalChart-yDMIRz-F.js";import"./once-Cymp7K-m.js";import"./Layer-DEH8wEnT.js";import"./dataEntryStyles-DdGT_MXF.js";import"./Label-BX_3bX4M.js";import"./Text-BEhXQO_G.js";import"./ZIndexLayer-BzIiOppS.js";import"./ActivePoints-Dll_zI2A.js";import"./Dot-BF7i82of.js";import"./types-BdDtt8Do.js";import"./Symbols-BMCAUsH5.js";import"./symbol-BUQhU5n2.js";import"./path-BBMZd4YL.js";import"./activeStyles-R96R_Efz.js";import"./useAnimationId-rLmIECDz.js";import"./SetGraphicalItem-DvWpzov6.js";import"./useIsDotOffScreen-COr-prAn.js";import"./zoomAnimationRegistry-BIesrxGp.js";import"./ActiveShapeUtils-DJPa055z.js";import"./Curve-C75BX6TU.js";import"./step-DMsjK38h.js";import"./useEffectiveDataKey-J8un6go4.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
