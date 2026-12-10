import{R as e}from"./iframe-4zf67emj.js";import{C as i}from"./Cross-CvZ6k83v.js";import{R as a}from"./zIndexSlice-CmnnOi26.js";import{C as p}from"./ComposedChart-CqFDIZGa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CihUTLhq.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DZyS0Lr6.js";import"./index-BAEVwyXN.js";import"./index-PxkqdKd3.js";import"./RechartsWrapper-Dlp0hNs7.js";import"./axisSelectors-_Vyk1mmq.js";import"./polarAxisSelectors-BTopoysG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CuWI-LPT.js";import"./index-_cYtadyh.js";import"./renderedTicksSlice-67Voeft4.js";import"./index-BA_V5-FP.js";import"./fillDefinitions-B1fP5j6n.js";import"./CartesianChart-BOKfX9HA.js";import"./chartDataContext-Cw639oKW.js";import"./CategoricalChart-DtKeds1M.js";const m={className:{control:{type:"text"},table:{type:{summary:"string"},category:"Style"}},height:{description:"Height of the cross in pixels.",table:{type:{summary:"number | string"},category:"General"}},left:{description:"The x-coordinate of the top left point in the boundary box of the cross.",control:{type:"number"},table:{type:{summary:"number"},category:"General"}},top:{description:"The y-coordinate of the top left point in the boundary box of the cross.",control:{type:"number"},table:{type:{summary:"number"},category:"General"}},width:{description:"Width of the cross in pixels.",table:{type:{summary:"number | string"},category:"General"}},x:{description:"The x-coordinate of the vertical line of the cross in pixels.",table:{type:{summary:"number | string"},category:"General"}},y:{description:"The y-coordinate of the horizontal line of the cross in pixels.",table:{type:{summary:"number | string"},category:"General"}}},I={component:i,argTypes:m},t={render:s=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{width:500,height:300,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(i,{...s}))),args:{y:100,x:500,top:0,left:0,height:1e3,width:1e3,stroke:"#000",fill:"none",strokeDasharray:"3 3",strokeWidth:10,strokeOpacity:.5}},P=["API"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart width={500} height={300} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <Cross {...args} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    y: 100,
    x: 500,
    top: 0,
    left: 0,
    height: 1000,
    width: 1000,
    stroke: '#000',
    fill: 'none',
    strokeDasharray: '3 3',
    strokeWidth: 10,
    strokeOpacity: 0.5
  }
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as API,P as __namedExportsOrder,I as default};
