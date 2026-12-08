import{R as r}from"./iframe-BsA5CqBd.js";import{g as s}from"./utils-ePvtT4un.js";import{E as i}from"./ErrorBar-CrO9ubWm.js";import{R as p}from"./zIndexSlice-CTZSpi5O.js";import{S as l}from"./ScatterChart-CiWkberk.js";import{C as u}from"./CartesianGrid-BMk4JttY.js";import{X as y}from"./XAxis-B85BYO7c.js";import{Y as c}from"./YAxis-DzW9XyOx.js";import{S as d}from"./Scatter-Bzl99iaa.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-B48BI3jL.js";import"./resolveDefaultProps-D0MGdvzl.js";import"./get-cmkoey9f.js";import"./ErrorBarContext-mNJu_IuT.js";import"./RechartsWrapper-Crxvf9tg.js";import"./axisSelectors-CReshegT.js";import"./redux-toolkit.esm-B_8Wiiux.js";import"./index-PunbISYg.js";import"./index-D0TQYY7T.js";import"./polarAxisSelectors-Bdyzbo77.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B-lx83Er.js";import"./index-D5Xihwx6.js";import"./index-BIzYBGV9.js";import"./renderedTicksSlice-aPHagn_p.js";import"./index-CUhLLS6l.js";import"./fillDefinitions-mS04Aa88.js";import"./dataEntryStyles-Cpzy94PD.js";import"./Label-D5k2RUrt.js";import"./Text-DA6eptO8.js";import"./ZIndexLayer-v9oHYZtO.js";import"./CSSTransitionAnimate-Y9_qcdeU.js";import"./useAnimationId-D6kfLwxh.js";import"./util-Dxo8gN5i.js";import"./CartesianChart-CGtpD0iU.js";import"./chartDataContext-C40hO9Gt.js";import"./CategoricalChart-iNKXwlae.js";import"./CartesianAxis-Ci87u8wd.js";import"./types-a5VdLqQm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./activeStyles-BqIozJbk.js";import"./Curve-BGA6gQCq.js";import"./step-C0m9nBVz.js";import"./path-BBMZd4YL.js";import"./tooltipContext-i7S3vXEH.js";import"./Symbols-SIMQor86.js";import"./symbol-DWOeKtWf.js";import"./ActiveShapeUtils-BtWY_F6n.js";import"./SetGraphicalItem-BMTnOHVc.js";import"./useEffectiveDataKey-DYSuUzVX.js";import"./useZoomAwareAnimation-DW6r_wDx.js";const h=[{x:45,y:100,z:150,errorY:[30,20],errorX:5},{x:100,y:200,z:200,errorY:[20,30],errorX:3},{x:120,y:100,z:260,errorY:20,errorX:[5,3]},{x:170,y:300,z:400,errorY:[15,18],errorX:4},{x:140,y:250,z:280,errorY:23,errorX:[6,7]},{x:150,y:400,z:500,errorY:[21,10],errorX:4},{x:110,y:280,z:200,errorY:21,errorX:[5,6]}],n={animationBegin:{control:{type:"number"},table:{type:{summary:"number"},category:"Animation",defaultValue:{summary:"0"}},defaultValue:0},animationDuration:{control:{type:"number"},table:{type:{summary:"number"},category:"Animation",defaultValue:{summary:"400"}},defaultValue:400},animationEasing:{table:{type:{summary:'"ease" | "ease-in" | "ease-in-out" | "ease-out" | "linear" | "spring" | EasingFunction | `cubic-bezier(${number},${number},${number},${number})`'},category:"Animation",defaultValue:{summary:"ease-in-out"}},defaultValue:"ease-in-out"},dataKey:{description:"Decides how to extract the value of this ErrorBar from the data:\n- `string`: the name of the field in the data object;\n- `number`: the index of the field in the data;\n- `function`: a function that receives the data object and returns the value of this ErrorBar.\n\nThe error values can be a single value for symmetric error bars;\nor an array of a lower and upper error value for asymmetric error bars.",table:{type:{summary:"DataKey<DataPointType, DataValueType>"},category:"General"}},direction:{description:`Direction of the error bar. Usually determined by chart layout, except in Scatter chart.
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
