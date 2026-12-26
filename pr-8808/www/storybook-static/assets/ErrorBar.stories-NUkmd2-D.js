import{R as r}from"./iframe-Bgj4at4F.js";import{g as s}from"./utils-ePvtT4un.js";import{E as i}from"./ErrorBar-B4-42Coq.js";import{R as p}from"./zIndexSlice-u8ZIlwen.js";import{S as l}from"./ScatterChart-BewtXjLF.js";import{C as u}from"./CartesianGrid-81FXipz9.js";import{X as y}from"./XAxis-CJNLUuJp.js";import{Y as c}from"./YAxis-spnfPfQo.js";import{S as d}from"./Scatter-hZMVGuk1.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-CMxgPNq9.js";import"./resolveDefaultProps-DAyv3K1w.js";import"./get-DkFe6FfX.js";import"./ErrorBarContext-DgfjeAvq.js";import"./RechartsWrapper-BEZ-Wmag.js";import"./axisSelectors-DN6JPRO7.js";import"./redux-toolkit.esm-BACapvj0.js";import"./index-DYk5A3D5.js";import"./index-BjyijXbq.js";import"./polarAxisSelectors-C6sbGXlA.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-yaoyW1mg.js";import"./index-BQeuJ9cU.js";import"./renderedTicksSlice-DbQ_tojj.js";import"./index-mpV7nhNA.js";import"./fillDefinitions-BrNxpnxz.js";import"./dataEntryStyles-BXFG5mdI.js";import"./Label-C67ytEcV.js";import"./Text-ff-xIzoB.js";import"./ZIndexLayer-UOpz8Qct.js";import"./CSSTransitionAnimate-DFNe1i6M.js";import"./useAnimationId-CtRPExwq.js";import"./util-Dxo8gN5i.js";import"./zoomAnimationRegistry-D07PK0xZ.js";import"./CartesianChart-BTUitnaf.js";import"./chartDataContext-CN1ytR4V.js";import"./CategoricalChart-BbQRJscl.js";import"./CartesianAxis-DFaOu9x3.js";import"./tags-1ets24TJ.js";import"./types-DJkedUzp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./tooltipContext-BaVSwehc.js";import"./Curve-BlKpQXLB.js";import"./step-BQ_8xeTq.js";import"./path-BBMZd4YL.js";import"./Symbols-BNDoJlWQ.js";import"./symbol-CGN_RRTw.js";import"./ActiveShapeUtils-CjU5FxJ9.js";import"./activeRowSelectors-BuzfEaa_.js";import"./activeStyles-CoDN-nuA.js";import"./SetGraphicalItem-L6OcSY8l.js";import"./useEffectiveDataKey-B2nzJqqd.js";const h=[{x:45,y:100,z:150,errorY:[30,20],errorX:5},{x:100,y:200,z:200,errorY:[20,30],errorX:3},{x:120,y:100,z:260,errorY:20,errorX:[5,3]},{x:170,y:300,z:400,errorY:[15,18],errorX:4},{x:140,y:250,z:280,errorY:23,errorX:[6,7]},{x:150,y:400,z:500,errorY:[21,10],errorX:4},{x:110,y:280,z:200,errorY:21,errorX:[5,6]}],n={animationBegin:{control:{type:"number"},table:{type:{summary:"number"},category:"Animation",defaultValue:{summary:"0"}},defaultValue:0},animationDuration:{control:{type:"number"},table:{type:{summary:"number"},category:"Animation",defaultValue:{summary:"400"}},defaultValue:400},animationEasing:{table:{type:{summary:'"ease" | "ease-in" | "ease-in-out" | "ease-out" | "linear" | "spring" | EasingFunction | `cubic-bezier(${number},${number},${number},${number})`'},category:"Animation",defaultValue:{summary:"ease-in-out"}},defaultValue:"ease-in-out"},dataKey:{description:"Decides how to extract the value of this ErrorBar from the data:\n- `string`: the name of the field in the data object;\n- `number`: the index of the field in the data;\n- `function`: a function that receives the data object and returns the value of this ErrorBar.\n\nThe error values can be a single value for symmetric error bars;\nor an array of a lower and upper error value for asymmetric error bars.",table:{type:{summary:"DataKey<DataPointType, DataValueType>"},category:"General"}},direction:{description:`Direction of the error bar. Usually determined by chart layout, except in Scatter chart.
In Scatter chart, "x" means horizontal error bars, "y" means vertical error bars.`,table:{type:{summary:"number | string"},category:"General"}},isAnimationActive:{control:{type:"boolean"},table:{type:{summary:"boolean"},category:"Animation",defaultValue:{summary:"true"}},defaultValue:!0},stroke:{description:'The stroke color. If "none", no line will be drawn.',control:{type:"color"},table:{type:{summary:"string"},category:"Style"}},strokeWidth:{description:"The width of the stroke",table:{type:{summary:"number | string"},category:"Style"}},width:{description:`Width of the error bar ends (the serifs) in pixels.
This is not the total width of the error bar, but just the width of the little lines at the ends.

The total width of the error bar is determined by the data value plus/minus the error value.`,table:{type:{summary:"number | string"},category:"General",defaultValue:{summary:"5"}},defaultValue:5},zIndex:{control:{type:"number"},table:{type:{summary:"number"},category:"General",defaultValue:{summary:"400"}},defaultValue:400}},br={component:i,argTypes:n},e={render:m=>r.createElement(p,{width:"100%",height:500},r.createElement(l,{margin:{top:5,right:30,left:20,bottom:5},width:730,height:250},r.createElement(u,null),r.createElement(y,{dataKey:"x",type:"number"}),r.createElement(c,{dataKey:"y",type:"number"}),r.createElement(d,{data:h,fill:"#ff7300"},r.createElement(i,{dataKey:"errorY",...m})))),args:{...s(n),width:4,strokeWidth:2,stroke:"green",direction:"y",dataKey:"errorY"}},fr=["API"];var t,a,o;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
}`,...(o=(a=e.parameters)==null?void 0:a.docs)==null?void 0:o.source}}};export{e as API,fr as __namedExportsOrder,br as default};
