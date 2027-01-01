import{R as r}from"./iframe-BJZhRsyv.js";import{g as s}from"./utils-ePvtT4un.js";import{E as i}from"./ErrorBar-Bx-NVrUd.js";import{R as p}from"./zIndexSlice-C36yjPLH.js";import{S as l}from"./ScatterChart-BwsfjShZ.js";import{C as u}from"./CartesianGrid-Ck-wt9U3.js";import{X as y}from"./XAxis-Ci-fO--U.js";import{Y as c}from"./YAxis-CxMrTe1N.js";import{S as d}from"./Scatter-DKwuBJKk.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-CjPbiK0t.js";import"./resolveDefaultProps-BdQysUw-.js";import"./get-DkFe6FfX.js";import"./ErrorBarContext-D9KKlgpL.js";import"./RechartsWrapper-BfO54eN0.js";import"./axisSelectors-CJ9ekwVw.js";import"./redux-toolkit.esm-CVlviJTJ.js";import"./index-B2VYQxGA.js";import"./index-DUgek9zJ.js";import"./viewport-D0uYmcel.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-D_rHVzk7.js";import"./index-CmWgBNAu.js";import"./renderedTicksSlice-D-CVZSFd.js";import"./index-CS5MT2bH.js";import"./fillDefinitions-Bd9iCntV.js";import"./dataEntryStyles-B7murptv.js";import"./Label-CrIJNSNW.js";import"./Text-BxdeqI6U.js";import"./ZIndexLayer-CkUF7nW3.js";import"./CSSTransitionAnimate-C3IylHZh.js";import"./useAnimationId-CY4FKmMP.js";import"./util-Dxo8gN5i.js";import"./zoomAnimationRegistry-a6o5zbrv.js";import"./CartesianChart-BjBr9hQD.js";import"./chartDataContext-DMvCyWgw.js";import"./CategoricalChart-DahoFsJL.js";import"./getTicks-Bw0pKRoe.js";import"./CartesianAxis-b49qkUUs.js";import"./tags-1ets24TJ.js";import"./types-DsUcbWsm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./tooltipContext-BPamgSxP.js";import"./Curve-BBOoFadH.js";import"./step-6TQ9rSno.js";import"./path-BBMZd4YL.js";import"./Symbols-Bdt7pA3g.js";import"./symbol-vRnFI3FC.js";import"./ActiveShapeUtils-CD0ahvdE.js";import"./activeRowSelectors-L3eBvkxE.js";import"./activeStyles-CXQDFgPL.js";import"./SetGraphicalItem-B4qtj8f1.js";import"./useEffectiveDataKey-B0AzYyqH.js";const h=[{x:45,y:100,z:150,errorY:[30,20],errorX:5},{x:100,y:200,z:200,errorY:[20,30],errorX:3},{x:120,y:100,z:260,errorY:20,errorX:[5,3]},{x:170,y:300,z:400,errorY:[15,18],errorX:4},{x:140,y:250,z:280,errorY:23,errorX:[6,7]},{x:150,y:400,z:500,errorY:[21,10],errorX:4},{x:110,y:280,z:200,errorY:21,errorX:[5,6]}],n={animationBegin:{control:{type:"number"},table:{type:{summary:"number"},category:"Animation",defaultValue:{summary:"0"}},defaultValue:0},animationDuration:{control:{type:"number"},table:{type:{summary:"number"},category:"Animation",defaultValue:{summary:"400"}},defaultValue:400},animationEasing:{table:{type:{summary:'"ease" | "ease-in" | "ease-in-out" | "ease-out" | "linear" | "spring" | EasingFunction | `cubic-bezier(${number},${number},${number},${number})`'},category:"Animation",defaultValue:{summary:"ease-in-out"}},defaultValue:"ease-in-out"},dataKey:{description:"Decides how to extract the value of this ErrorBar from the data:\n- `string`: the name of the field in the data object;\n- `number`: the index of the field in the data;\n- `function`: a function that receives the data object and returns the value of this ErrorBar.\n\nThe error values can be a single value for symmetric error bars;\nor an array of a lower and upper error value for asymmetric error bars.",table:{type:{summary:"DataKey<DataPointType, DataValueType>"},category:"General"}},direction:{description:`Direction of the error bar. Usually determined by chart layout, except in Scatter chart.
In Scatter chart, "x" means horizontal error bars, "y" means vertical error bars.`,table:{type:{summary:"number | string"},category:"General"}},isAnimationActive:{control:{type:"boolean"},table:{type:{summary:"boolean"},category:"Animation",defaultValue:{summary:"true"}},defaultValue:!0},stroke:{description:'The stroke color. If "none", no line will be drawn.',control:{type:"color"},table:{type:{summary:"string"},category:"Style"}},strokeWidth:{description:"The width of the stroke",table:{type:{summary:"number | string"},category:"Style"}},width:{description:`Width of the error bar ends (the serifs) in pixels.
This is not the total width of the error bar, but just the width of the little lines at the ends.

The total width of the error bar is determined by the data value plus/minus the error value.`,table:{type:{summary:"number | string"},category:"General",defaultValue:{summary:"5"}},defaultValue:5},zIndex:{control:{type:"number"},table:{type:{summary:"number"},category:"General",defaultValue:{summary:"400"}},defaultValue:400}},fr={component:i,argTypes:n},e={render:m=>r.createElement(p,{width:"100%",height:500},r.createElement(l,{margin:{top:5,right:30,left:20,bottom:5},width:730,height:250},r.createElement(u,null),r.createElement(y,{dataKey:"x",type:"number"}),r.createElement(c,{dataKey:"y",type:"number"}),r.createElement(d,{data:h,fill:"#ff7300"},r.createElement(i,{dataKey:"errorY",...m})))),args:{...s(n),width:4,strokeWidth:2,stroke:"green",direction:"y",dataKey:"errorY"}},gr=["API"];var t,a,o;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
}`,...(o=(a=e.parameters)==null?void 0:a.docs)==null?void 0:o.source}}};export{e as API,gr as __namedExportsOrder,fr as default};
