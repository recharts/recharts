import{R as r}from"./iframe-4f-HFhlM.js";import{g as s}from"./utils-ePvtT4un.js";import{E as i}from"./ErrorBar-DREc_eRO.js";import{R as p}from"./zIndexSlice-drPmQnrg.js";import{S as l}from"./ScatterChart-BfGc88Pq.js";import{C as u}from"./CartesianGrid-B50yKD_A.js";import{X as y}from"./XAxis-og0b5jSx.js";import{Y as c}from"./YAxis-DOgKh653.js";import{S as d}from"./Scatter-DGF-W_2J.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-D_1A07Nk.js";import"./resolveDefaultProps-DacfeUZu.js";import"./get-DkFe6FfX.js";import"./ErrorBarContext-R14U8pdj.js";import"./RechartsWrapper-u5kpO-su.js";import"./axisSelectors-DmtGRrY-.js";import"./redux-toolkit.esm-BsJcpSxt.js";import"./index-CeGp_-pT.js";import"./index-DX-ld6XH.js";import"./polarAxisSelectors-QV0CrjkS.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-VGCAuFiR.js";import"./index-93QH3YGy.js";import"./renderedTicksSlice-DtNMbEC3.js";import"./index-CksMd-09.js";import"./fillDefinitions-B1tpgbHE.js";import"./dataEntryStyles-DYKNxdkM.js";import"./Label-BiFEraMA.js";import"./Text-D71TzYZQ.js";import"./ZIndexLayer-D-TJMJ-r.js";import"./CSSTransitionAnimate-CPHYppR3.js";import"./useAnimationId-DZpUzi2C.js";import"./util-Dxo8gN5i.js";import"./CartesianChart-BsiS_Jj5.js";import"./chartDataContext-C19MtRPO.js";import"./CategoricalChart-Drz8Ce9c.js";import"./CartesianAxis-DLWd-Zt-.js";import"./tags-1ets24TJ.js";import"./types-B5wgVtcJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./activeStyles-D2t55v_i.js";import"./Curve-2kKnA95A.js";import"./step-B4oZuCXq.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DnkCYnUs.js";import"./Symbols-DXj4VI75.js";import"./symbol-joxTVR-o.js";import"./ActiveShapeUtils-BsghpWA3.js";import"./SetGraphicalItem-DII3n6sf.js";import"./useEffectiveDataKey-DEsdYQ8Y.js";const h=[{x:45,y:100,z:150,errorY:[30,20],errorX:5},{x:100,y:200,z:200,errorY:[20,30],errorX:3},{x:120,y:100,z:260,errorY:20,errorX:[5,3]},{x:170,y:300,z:400,errorY:[15,18],errorX:4},{x:140,y:250,z:280,errorY:23,errorX:[6,7]},{x:150,y:400,z:500,errorY:[21,10],errorX:4},{x:110,y:280,z:200,errorY:21,errorX:[5,6]}],n={animationBegin:{control:{type:"number"},table:{type:{summary:"number"},category:"Animation",defaultValue:{summary:"0"}},defaultValue:0},animationDuration:{control:{type:"number"},table:{type:{summary:"number"},category:"Animation",defaultValue:{summary:"400"}},defaultValue:400},animationEasing:{table:{type:{summary:'"ease" | "ease-in" | "ease-in-out" | "ease-out" | "linear" | "spring" | EasingFunction | `cubic-bezier(${number},${number},${number},${number})`'},category:"Animation",defaultValue:{summary:"ease-in-out"}},defaultValue:"ease-in-out"},dataKey:{description:"Decides how to extract the value of this ErrorBar from the data:\n- `string`: the name of the field in the data object;\n- `number`: the index of the field in the data;\n- `function`: a function that receives the data object and returns the value of this ErrorBar.\n\nThe error values can be a single value for symmetric error bars;\nor an array of a lower and upper error value for asymmetric error bars.",table:{type:{summary:"DataKey<DataPointType, DataValueType>"},category:"General"}},direction:{description:`Direction of the error bar. Usually determined by chart layout, except in Scatter chart.
In Scatter chart, "x" means horizontal error bars, "y" means vertical error bars.`,table:{type:{summary:"number | string"},category:"General"}},isAnimationActive:{control:{type:"boolean"},table:{type:{summary:"boolean"},category:"Animation",defaultValue:{summary:"true"}},defaultValue:!0},stroke:{description:'The stroke color. If "none", no line will be drawn.',control:{type:"color"},table:{type:{summary:"string"},category:"Style"}},strokeWidth:{description:"The width of the stroke",table:{type:{summary:"number | string"},category:"Style"}},width:{description:`Width of the error bar ends (the serifs) in pixels.
This is not the total width of the error bar, but just the width of the little lines at the ends.

The total width of the error bar is determined by the data value plus/minus the error value.`,table:{type:{summary:"number | string"},category:"General",defaultValue:{summary:"5"}},defaultValue:5},zIndex:{control:{type:"number"},table:{type:{summary:"number"},category:"General",defaultValue:{summary:"400"}},defaultValue:400}},cr={component:i,argTypes:n},e={render:m=>r.createElement(p,{width:"100%",height:500},r.createElement(l,{margin:{top:5,right:30,left:20,bottom:5},width:730,height:250},r.createElement(u,null),r.createElement(y,{dataKey:"x",type:"number"}),r.createElement(c,{dataKey:"y",type:"number"}),r.createElement(d,{data:h,fill:"#ff7300"},r.createElement(i,{dataKey:"errorY",...m})))),args:{...s(n),width:4,strokeWidth:2,stroke:"green",direction:"y",dataKey:"errorY"}},dr=["API"];var t,a,o;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <ResponsiveContainer width="100%" height={500}>
        <ScatterChart margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }} width={730} height={250}>
          <CartesianGrid />
          <XAxis dataKey="x" type="number" />
          <YAxis dataKey="y" type="number" />
          <Scatter data={errorData} fill="#ff7300">
            <ErrorBar dataKey="errorY" {...args} />
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(ErrorBarArgs),
    width: 4,
    strokeWidth: 2,
    stroke: 'green',
    direction: 'y',
    dataKey: 'errorY'
  }
}`,...(o=(a=e.parameters)==null?void 0:a.docs)==null?void 0:o.source}}};export{e as API,dr as __namedExportsOrder,cr as default};
