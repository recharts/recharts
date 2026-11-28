import{R as r}from"./iframe-DH3RJcHd.js";import{g as s}from"./utils-ePvtT4un.js";import{E as i}from"./ErrorBar-CrZk8bqK.js";import{R as p}from"./zIndexSlice-CG27LI3b.js";import{S as l}from"./ScatterChart-BzrfK_nR.js";import{C as u}from"./CartesianGrid-Bp91CBYz.js";import{X as y}from"./XAxis-BVRlEKwL.js";import{Y as c}from"./YAxis-BQTpFtN5.js";import{S as d}from"./Scatter-IbyTLVZ-.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-DDIEv7eb.js";import"./resolveDefaultProps-Dal177Zv.js";import"./get-CjriyByo.js";import"./ErrorBarContext-C5VgpRDI.js";import"./RechartsWrapper-BjTM2veI.js";import"./axisSelectors-C7ljRB99.js";import"./redux-toolkit.esm-DbIt4ahr.js";import"./index-BnkHnNQ8.js";import"./index-BXYaPA1-.js";import"./polarAxisSelectors-BBz2k2LV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Ddbi3Gz0.js";import"./index-BEshHnD8.js";import"./index-Ce9M9HA9.js";import"./renderedTicksSlice-Dscrx8Mj.js";import"./index-Cs7MR0m0.js";import"./fillDefinitions-m4wFbHsR.js";import"./dataEntryStyles-BWzcbeSc.js";import"./Label-BvpaV5nM.js";import"./Text-a0WSZrfg.js";import"./ZIndexLayer-D_1ArbH6.js";import"./CSSTransitionAnimate-BPWusJ_x.js";import"./useAnimationId-lRIGQtsk.js";import"./util-Dxo8gN5i.js";import"./CartesianChart-HDfUEmai.js";import"./chartDataContext-CkQE2VBQ.js";import"./CategoricalChart-BVtkoOaw.js";import"./CartesianAxis-VD4BSmY1.js";import"./types-DLLJ5ijs.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./activeStyles-kMZiZ_xM.js";import"./Curve-BgOIMJsV.js";import"./step-DliQfGlM.js";import"./path-BBMZd4YL.js";import"./tooltipContext-CMyEq0tH.js";import"./Symbols-DO0LYaQz.js";import"./symbol-CvNwPhzJ.js";import"./ActiveShapeUtils-fMQV70Wb.js";import"./SetGraphicalItem-tNoBMldf.js";import"./useEffectiveDataKey-BCL5SklG.js";const h=[{x:45,y:100,z:150,errorY:[30,20],errorX:5},{x:100,y:200,z:200,errorY:[20,30],errorX:3},{x:120,y:100,z:260,errorY:20,errorX:[5,3]},{x:170,y:300,z:400,errorY:[15,18],errorX:4},{x:140,y:250,z:280,errorY:23,errorX:[6,7]},{x:150,y:400,z:500,errorY:[21,10],errorX:4},{x:110,y:280,z:200,errorY:21,errorX:[5,6]}],n={animationBegin:{control:{type:"number"},table:{type:{summary:"number"},category:"Animation",defaultValue:{summary:"0"}},defaultValue:0},animationDuration:{control:{type:"number"},table:{type:{summary:"number"},category:"Animation",defaultValue:{summary:"400"}},defaultValue:400},animationEasing:{table:{type:{summary:'"ease" | "ease-in" | "ease-in-out" | "ease-out" | "linear" | "spring" | EasingFunction | `cubic-bezier(${number},${number},${number},${number})`'},category:"Animation",defaultValue:{summary:"ease-in-out"}},defaultValue:"ease-in-out"},dataKey:{description:"Decides how to extract the value of this ErrorBar from the data:\n- `string`: the name of the field in the data object;\n- `number`: the index of the field in the data;\n- `function`: a function that receives the data object and returns the value of this ErrorBar.\n\nThe error values can be a single value for symmetric error bars;\nor an array of a lower and upper error value for asymmetric error bars.",table:{type:{summary:"DataKey<DataPointType, DataValueType>"},category:"General"}},direction:{description:`Direction of the error bar. Usually determined by chart layout, except in Scatter chart.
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
