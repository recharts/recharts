import{R as r}from"./iframe-B2HJRddD.js";import{g as s}from"./utils-ePvtT4un.js";import{E as i}from"./ErrorBar-Do29YV6l.js";import{R as p}from"./zIndexSlice-BaUi1N5-.js";import{S as l}from"./ScatterChart-CfVgWR-3.js";import{C as u}from"./CartesianGrid-Cj2hejxr.js";import{X as y}from"./XAxis-Cf11qEV7.js";import{Y as c}from"./YAxis-DoVP4P03.js";import{S as d}from"./Scatter-DktD0HSU.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-CuyqkztB.js";import"./resolveDefaultProps-BS3ZAdix.js";import"./get-DkFe6FfX.js";import"./ErrorBarContext-Bn7QRHyp.js";import"./RechartsWrapper-CVNXst8d.js";import"./axisSelectors-CYfWtbxo.js";import"./redux-toolkit.esm-C7x_AV8W.js";import"./index-CseYzCRu.js";import"./index-D-m82wu1.js";import"./viewport-BR2qIgvI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DFYGoxIb.js";import"./index-BVy85YJh.js";import"./renderedTicksSlice-BF-iAQRM.js";import"./index-BnPLln7N.js";import"./fillDefinitions-BObgRjHo.js";import"./dataEntryStyles-Bq4YsdUc.js";import"./Label-CWY2AxTa.js";import"./Text-C-LL-jo3.js";import"./ZIndexLayer-CS0glqdE.js";import"./CSSTransitionAnimate-BLu3Cy2x.js";import"./useAnimationId-BXhMw-h2.js";import"./util-Dxo8gN5i.js";import"./zoomAnimationRegistry-B6uDAL3A.js";import"./CartesianChart-BsiGU-Nt.js";import"./chartDataContext-BjuNNiYj.js";import"./CategoricalChart-BG80yA2q.js";import"./getTicks-B3Uyjiqj.js";import"./CartesianAxis-BTDKKWJR.js";import"./tags-1ets24TJ.js";import"./types-BBa64_5b.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./tooltipContext-C8UNn6Kr.js";import"./Curve-CV3cOgPE.js";import"./step-DnrBZ0Gg.js";import"./path-BBMZd4YL.js";import"./Symbols-BQZ7jrZF.js";import"./symbol-C7q6345V.js";import"./ActiveShapeUtils-CtXZC9FN.js";import"./activeRowSelectors-CFEEeJje.js";import"./activeStyles-CQ6_CYjI.js";import"./SetGraphicalItem-BF6VcePp.js";import"./useEffectiveDataKey-B7PWYqvQ.js";const h=[{x:45,y:100,z:150,errorY:[30,20],errorX:5},{x:100,y:200,z:200,errorY:[20,30],errorX:3},{x:120,y:100,z:260,errorY:20,errorX:[5,3]},{x:170,y:300,z:400,errorY:[15,18],errorX:4},{x:140,y:250,z:280,errorY:23,errorX:[6,7]},{x:150,y:400,z:500,errorY:[21,10],errorX:4},{x:110,y:280,z:200,errorY:21,errorX:[5,6]}],n={animationBegin:{control:{type:"number"},table:{type:{summary:"number"},category:"Animation",defaultValue:{summary:"0"}},defaultValue:0},animationDuration:{control:{type:"number"},table:{type:{summary:"number"},category:"Animation",defaultValue:{summary:"400"}},defaultValue:400},animationEasing:{table:{type:{summary:'"ease" | "ease-in" | "ease-in-out" | "ease-out" | "linear" | "spring" | EasingFunction | `cubic-bezier(${number},${number},${number},${number})`'},category:"Animation",defaultValue:{summary:"ease-in-out"}},defaultValue:"ease-in-out"},dataKey:{description:"Decides how to extract the value of this ErrorBar from the data:\n- `string`: the name of the field in the data object;\n- `number`: the index of the field in the data;\n- `function`: a function that receives the data object and returns the value of this ErrorBar.\n\nThe error values can be a single value for symmetric error bars;\nor an array of a lower and upper error value for asymmetric error bars.",table:{type:{summary:"DataKey<DataPointType, DataValueType>"},category:"General"}},direction:{description:`Direction of the error bar. Usually determined by chart layout, except in Scatter chart.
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
