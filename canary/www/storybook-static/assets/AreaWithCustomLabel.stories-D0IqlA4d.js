import{R as r}from"./iframe-BWxgDquU.js";import{R as c}from"./zIndexSlice-D65TrB-z.js";import{C as d}from"./ComposedChart-BMHb3ok6.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DP-NVGeh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D1yE002U.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DVYwXG4g.js";import"./index-DSv_Hznu.js";import"./index-CygqkNHA.js";import"./RechartsWrapper-CZe1xViF.js";import"./axisSelectors-C2zUtcIw.js";import"./polarAxisSelectors-CLqmoOE_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-nQLRJi3q.js";import"./index-CTMPsocT.js";import"./renderedTicksSlice-BNw9uIed.js";import"./index-BJ9LTEem.js";import"./fillDefinitions-CydY9E-J.js";import"./CartesianChart-CnynPRWJ.js";import"./chartDataContext-r2uX4kMT.js";import"./CategoricalChart-fz0JSKQc.js";import"./getRadiusAndStrokeWidthFromDot-DSAA0-cq.js";import"./Layer-DRCBnH0c.js";import"./dataEntryStyles-Co_VzMGe.js";import"./Label-DTaBbQws.js";import"./Text-D-gBizvA.js";import"./ZIndexLayer-CclaEQAp.js";import"./ActivePoints-CIIeZAq8.js";import"./Dot-CkE2V3NK.js";import"./types-Brg_LDb3.js";import"./activeStyles-H1-HBSo5.js";import"./useAnimationId-CVFmVX72.js";import"./Symbols-j1Wh1IE9.js";import"./symbol-BBvqZDkm.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-tE-reWPp.js";import"./ActiveShapeUtils-DHV33kPA.js";import"./Curve-BT-RfFuG.js";import"./step-Da3mqgJZ.js";import"./useEffectiveDataKey-CeBJcU-3.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
