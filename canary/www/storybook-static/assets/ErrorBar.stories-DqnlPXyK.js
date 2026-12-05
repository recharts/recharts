import{R as r}from"./iframe-CR_mcCfX.js";import{g as s}from"./utils-ePvtT4un.js";import{E as i}from"./ErrorBar-DAzcF_Mr.js";import{R as p}from"./zIndexSlice-Dhwc0Z2w.js";import{S as l}from"./ScatterChart-Czg5nJdv.js";import{C as u}from"./CartesianGrid-BW949LS9.js";import{X as y}from"./XAxis-CFAagNe3.js";import{Y as c}from"./YAxis-C0s_3pLA.js";import{S as d}from"./Scatter-BWiuDUEz.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-CRIJ0DFL.js";import"./resolveDefaultProps-C671DHTY.js";import"./get-cmkoey9f.js";import"./ErrorBarContext-B7_eABe4.js";import"./RechartsWrapper-D3_sYcZy.js";import"./axisSelectors-CcjoELCa.js";import"./redux-toolkit.esm-Chotl_Iu.js";import"./index-DUc49uKa.js";import"./index-CqntDMgy.js";import"./polarAxisSelectors-D60fwHvH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DU15QziJ.js";import"./index-DqjZ011Z.js";import"./index-DKvRy9jC.js";import"./renderedTicksSlice-DTnkwMNf.js";import"./index-CzVEv2px.js";import"./fillDefinitions-C1lR_GlI.js";import"./dataEntryStyles-Dflowiem.js";import"./Label-CJboekBr.js";import"./Text-KuYHcGmU.js";import"./ZIndexLayer-ClKWA6Le.js";import"./CSSTransitionAnimate-_y6MajB-.js";import"./useAnimationId-BdxUM0ee.js";import"./util-Dxo8gN5i.js";import"./CartesianChart-BJLGOx_5.js";import"./chartDataContext-CfQarzpj.js";import"./CategoricalChart-3xpfRX9h.js";import"./CartesianAxis-BwLKRNBp.js";import"./types-CcYFXYXb.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./activeStyles-B8X_yZn6.js";import"./Curve-Bo1E51NU.js";import"./step-OmlKUwtd.js";import"./path-BBMZd4YL.js";import"./tooltipContext-SH_UfU41.js";import"./Symbols-Bw1GCRX-.js";import"./symbol-7NLt7Jde.js";import"./ActiveShapeUtils-BC7IwFq7.js";import"./SetGraphicalItem-D2joIyjr.js";import"./useEffectiveDataKey-Ciy6JbEL.js";import"./useZoomAwareAnimation-BZUQw5PE.js";const h=[{x:45,y:100,z:150,errorY:[30,20],errorX:5},{x:100,y:200,z:200,errorY:[20,30],errorX:3},{x:120,y:100,z:260,errorY:20,errorX:[5,3]},{x:170,y:300,z:400,errorY:[15,18],errorX:4},{x:140,y:250,z:280,errorY:23,errorX:[6,7]},{x:150,y:400,z:500,errorY:[21,10],errorX:4},{x:110,y:280,z:200,errorY:21,errorX:[5,6]}],n={animationBegin:{control:{type:"number"},table:{type:{summary:"number"},category:"Animation",defaultValue:{summary:"0"}},defaultValue:0},animationDuration:{control:{type:"number"},table:{type:{summary:"number"},category:"Animation",defaultValue:{summary:"400"}},defaultValue:400},animationEasing:{table:{type:{summary:'"ease" | "ease-in" | "ease-in-out" | "ease-out" | "linear" | "spring" | EasingFunction | `cubic-bezier(${number},${number},${number},${number})`'},category:"Animation",defaultValue:{summary:"ease-in-out"}},defaultValue:"ease-in-out"},dataKey:{description:"Decides how to extract the value of this ErrorBar from the data:\n- `string`: the name of the field in the data object;\n- `number`: the index of the field in the data;\n- `function`: a function that receives the data object and returns the value of this ErrorBar.\n\nThe error values can be a single value for symmetric error bars;\nor an array of a lower and upper error value for asymmetric error bars.",table:{type:{summary:"DataKey<DataPointType, DataValueType>"},category:"General"}},direction:{description:`Direction of the error bar. Usually determined by chart layout, except in Scatter chart.
In Scatter chart, "x" means horizontal error bars, "y" means vertical error bars.`,table:{type:{summary:"number | string"},category:"General"}},isAnimationActive:{control:{type:"boolean"},table:{type:{summary:"boolean"},category:"Animation",defaultValue:{summary:"true"}},defaultValue:!0},stroke:{description:'The stroke color. If "none", no line will be drawn.',control:{type:"color"},table:{type:{summary:"string"},category:"Style"}},strokeWidth:{description:"The width of the stroke",table:{type:{summary:"number | string"},category:"Style"}},width:{description:`Width of the error bar ends (the serifs) in pixels.
This is not the total width of the error bar, but just the width of the little lines at the ends.

The total width of the error bar is determined by the data value plus/minus the error value.`,table:{type:{summary:"number | string"},category:"General",defaultValue:{summary:"5"}},defaultValue:5},zIndex:{control:{type:"number"},table:{type:{summary:"number"},category:"General",defaultValue:{summary:"400"}},defaultValue:400}},dr={component:i,argTypes:n},e={render:m=>r.createElement(p,{width:"100%",height:500},r.createElement(l,{margin:{top:5,right:30,left:20,bottom:5},width:730,height:250},r.createElement(u,null),r.createElement(y,{dataKey:"x",type:"number"}),r.createElement(c,{dataKey:"y",type:"number"}),r.createElement(d,{data:h,fill:"#ff7300"},r.createElement(i,{dataKey:"errorY",...m})))),args:{...s(n),width:4,strokeWidth:2,stroke:"green",direction:"y",dataKey:"errorY"}},hr=["API"];var t,a,o;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
}`,...(o=(a=e.parameters)==null?void 0:a.docs)==null?void 0:o.source}}};export{e as API,hr as __namedExportsOrder,dr as default};
