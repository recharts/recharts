import{R as r}from"./iframe-C6rtdvrr.js";import{R as c}from"./zIndexSlice-CAtbq6kZ.js";import{C as d}from"./ComposedChart-BOAKUJpE.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-sfPcXjWn.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D_TYd-U8.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BJJWI0fs.js";import"./index-C-3Q-qhz.js";import"./index-DRIVojrj.js";import"./RechartsWrapper-C6iFmszv.js";import"./axisSelectors-C__LBaES.js";import"./polarAxisSelectors-_YbKHbOK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-MNt2Kaw9.js";import"./index-BpDtn1Ab.js";import"./renderedTicksSlice-C4i5u1o2.js";import"./index-DX7c2QvY.js";import"./fillDefinitions-D9Y3d7U0.js";import"./CartesianChart-BGXm9iJ5.js";import"./chartDataContext-Cy2bhdzf.js";import"./CategoricalChart-Dq6d53PN.js";import"./getRadiusAndStrokeWidthFromDot-DcZvGdzc.js";import"./Layer-Difq_HEb.js";import"./dataEntryStyles-C8QHsINv.js";import"./Label-D8OibOcd.js";import"./Text-D-G6hgQz.js";import"./ZIndexLayer-Cwjfm-Td.js";import"./ActivePoints-CvMZP7yA.js";import"./Dot-C1VocsLl.js";import"./types-BYFbzAZG.js";import"./activeStyles-8d7Ue8H5.js";import"./useAnimationId-Cq4k_kMn.js";import"./Symbols-BS9bzdh4.js";import"./symbol-EfeLkonW.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-C7p1M_XZ.js";import"./ActiveShapeUtils-DRO_6WAC.js";import"./Curve-DScvHuZL.js";import"./step-B1vmTUNL.js";import"./useEffectiveDataKey-LFTnL6XV.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
