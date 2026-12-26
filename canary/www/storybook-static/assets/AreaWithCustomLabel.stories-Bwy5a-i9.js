import{R as r}from"./iframe-C_J7XnBE.js";import{R as c}from"./zIndexSlice-ByreKK3A.js";import{C as d}from"./ComposedChart-DnPoxDS0.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DCOFhGvg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BxXNlIcp.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BVLz91Mr.js";import"./index-BCcP4THf.js";import"./index-Y3cvZYhP.js";import"./RechartsWrapper-CqYxhCwe.js";import"./axisSelectors-BWuQbjYG.js";import"./polarAxisSelectors-CnmbRbS2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BGBcoE8z.js";import"./index-CYeH3who.js";import"./renderedTicksSlice-K-1X2j0f.js";import"./index-Z0q_YEAG.js";import"./fillDefinitions-dx86vhil.js";import"./CartesianChart-DbzXeVnr.js";import"./chartDataContext-BXAdyThn.js";import"./CategoricalChart-DaOZywDA.js";import"./once-Cymp7K-m.js";import"./Layer-DRo_QJJQ.js";import"./dataEntryStyles-n-D8Cf0Q.js";import"./Label-CPvD7v5o.js";import"./Text-CGwrZlci.js";import"./ZIndexLayer-D8aSAKS1.js";import"./ActivePoints-DvQLEGVl.js";import"./Dot-Cug0bPny.js";import"./types-ps1qSV4B.js";import"./Symbols-DCD_lvgF.js";import"./symbol-C-wFPFxj.js";import"./path-BBMZd4YL.js";import"./activeStyles-C3mgvGmO.js";import"./useAnimationId-B4bjjAC2.js";import"./SetGraphicalItem-BXCAmgTJ.js";import"./useIsDotOffScreen-BTKNJPX8.js";import"./ActiveShapeUtils-TYirxnrJ.js";import"./Curve-Bap_O9YQ.js";import"./step-XkKktcZr.js";import"./useEffectiveDataKey-Bsd4PnGp.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
