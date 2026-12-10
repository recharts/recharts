import{R as r}from"./iframe-CYqf7mCk.js";import{g as s}from"./utils-ePvtT4un.js";import{E as i}from"./ErrorBar-CqWWK6W-.js";import{R as p}from"./zIndexSlice-DqONaDym.js";import{S as l}from"./ScatterChart-ZyRKBNjG.js";import{C as u}from"./CartesianGrid-DA62pAgV.js";import{X as y}from"./XAxis-D4F6ARWt.js";import{Y as c}from"./YAxis-BNYU8MkS.js";import{S as d}from"./Scatter-RLYawns8.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-Co0QsTXH.js";import"./resolveDefaultProps-CLe8w6bx.js";import"./get-DkFe6FfX.js";import"./ErrorBarContext-DUdGpw6Q.js";import"./RechartsWrapper-MrhJX1tl.js";import"./axisSelectors-0MzsLcU0.js";import"./redux-toolkit.esm-DwDObLqs.js";import"./index-D_Udw7MK.js";import"./index-kH8Oy67M.js";import"./polarAxisSelectors-C8joaj0_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-sfxRkdBj.js";import"./index-BMCYX_3W.js";import"./renderedTicksSlice-CfSrApxA.js";import"./index-DFnI_Eur.js";import"./fillDefinitions-CKd4-b3h.js";import"./dataEntryStyles-C2j3c6JQ.js";import"./Label-DE37C7u-.js";import"./Text-D__sUIgm.js";import"./ZIndexLayer-hE2UqFuc.js";import"./CSSTransitionAnimate-DHYqkhW8.js";import"./useAnimationId-rGhL81YG.js";import"./util-Dxo8gN5i.js";import"./CartesianChart-BnS7_Psl.js";import"./chartDataContext-Deqk0ZmC.js";import"./CategoricalChart-BF2mjcXC.js";import"./CartesianAxis-CJUyJrQZ.js";import"./tags-1ets24TJ.js";import"./types-DLpWs_5n.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./activeStyles-DQlaU700.js";import"./Curve-C_cMLSJv.js";import"./step-CwCAoWC2.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DeAyk5qg.js";import"./Symbols-RjR-7sAH.js";import"./symbol-Begw4ikV.js";import"./ActiveShapeUtils-B9hUjzBn.js";import"./SetGraphicalItem-D2tte9xz.js";import"./useEffectiveDataKey-DiTs3qOn.js";const h=[{x:45,y:100,z:150,errorY:[30,20],errorX:5},{x:100,y:200,z:200,errorY:[20,30],errorX:3},{x:120,y:100,z:260,errorY:20,errorX:[5,3]},{x:170,y:300,z:400,errorY:[15,18],errorX:4},{x:140,y:250,z:280,errorY:23,errorX:[6,7]},{x:150,y:400,z:500,errorY:[21,10],errorX:4},{x:110,y:280,z:200,errorY:21,errorX:[5,6]}],n={animationBegin:{control:{type:"number"},table:{type:{summary:"number"},category:"Animation",defaultValue:{summary:"0"}},defaultValue:0},animationDuration:{control:{type:"number"},table:{type:{summary:"number"},category:"Animation",defaultValue:{summary:"400"}},defaultValue:400},animationEasing:{table:{type:{summary:'"ease" | "ease-in" | "ease-in-out" | "ease-out" | "linear" | "spring" | EasingFunction | `cubic-bezier(${number},${number},${number},${number})`'},category:"Animation",defaultValue:{summary:"ease-in-out"}},defaultValue:"ease-in-out"},dataKey:{description:"Decides how to extract the value of this ErrorBar from the data:\n- `string`: the name of the field in the data object;\n- `number`: the index of the field in the data;\n- `function`: a function that receives the data object and returns the value of this ErrorBar.\n\nThe error values can be a single value for symmetric error bars;\nor an array of a lower and upper error value for asymmetric error bars.",table:{type:{summary:"DataKey<DataPointType, DataValueType>"},category:"General"}},direction:{description:`Direction of the error bar. Usually determined by chart layout, except in Scatter chart.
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
