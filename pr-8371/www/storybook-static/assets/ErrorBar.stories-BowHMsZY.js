import{R as r}from"./iframe-BDUySw3l.js";import{g as s}from"./utils-ePvtT4un.js";import{E as i}from"./ErrorBar-Cb9ibNm6.js";import{R as p}from"./zIndexSlice-C_7lh4Wg.js";import{S as l}from"./ScatterChart-BZLxLnS8.js";import{C as u}from"./CartesianGrid-8bMMf-GT.js";import{X as y}from"./XAxis-CX-QUZ7Y.js";import{Y as c}from"./YAxis-7KxFopYN.js";import{S as d}from"./Scatter-BFRuWjVQ.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-DX0__FGy.js";import"./resolveDefaultProps-0ixHxf-H.js";import"./get-CjriyByo.js";import"./ErrorBarContext-BdXZMntr.js";import"./RechartsWrapper-BKr-0e-0.js";import"./axisSelectors-CZ3mCvOT.js";import"./redux-toolkit.esm-Cuc3oFEO.js";import"./index-C3A0Hel3.js";import"./index-Bicijyr7.js";import"./polarAxisSelectors-DPMdXmRJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BjeBO0kv.js";import"./index-TfJUFk4G.js";import"./index-CdtIHqi9.js";import"./renderedTicksSlice-DbsvDVCB.js";import"./index-CZ831hkK.js";import"./fillDefinitions-DlgJFpTY.js";import"./dataEntryStyles-Bn22RWUr.js";import"./Label-Cewph50D.js";import"./Text-COP-V1xI.js";import"./ZIndexLayer-C9j5wzfP.js";import"./CSSTransitionAnimate-CKTxYZ9F.js";import"./useAnimationId-CowmPo_3.js";import"./util-Dxo8gN5i.js";import"./CartesianChart-B_S3e74e.js";import"./chartDataContext-Ce1u7xqP.js";import"./CategoricalChart-Kvl-3GNt.js";import"./CartesianAxis-CVT2cKtG.js";import"./types-BcKpTTNY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./activeStyles-BBA4_076.js";import"./Curve-BtBvSyLp.js";import"./step-D65avHj8.js";import"./path-BBMZd4YL.js";import"./tooltipContext-jYgTKTdK.js";import"./Symbols-DzSUr-xx.js";import"./symbol-CUcg_d0w.js";import"./ActiveShapeUtils-CYOwct-O.js";import"./SetGraphicalItem-Dg2cDIj_.js";import"./useEffectiveDataKey-BAm2IhW-.js";import"./useZoomAwareAnimation-BTL3x1QF.js";const h=[{x:45,y:100,z:150,errorY:[30,20],errorX:5},{x:100,y:200,z:200,errorY:[20,30],errorX:3},{x:120,y:100,z:260,errorY:20,errorX:[5,3]},{x:170,y:300,z:400,errorY:[15,18],errorX:4},{x:140,y:250,z:280,errorY:23,errorX:[6,7]},{x:150,y:400,z:500,errorY:[21,10],errorX:4},{x:110,y:280,z:200,errorY:21,errorX:[5,6]}],n={animationBegin:{control:{type:"number"},table:{type:{summary:"number"},category:"Animation",defaultValue:{summary:"0"}},defaultValue:0},animationDuration:{control:{type:"number"},table:{type:{summary:"number"},category:"Animation",defaultValue:{summary:"400"}},defaultValue:400},animationEasing:{table:{type:{summary:'"ease" | "ease-in" | "ease-in-out" | "ease-out" | "linear" | "spring" | EasingFunction | `cubic-bezier(${number},${number},${number},${number})`'},category:"Animation",defaultValue:{summary:"ease-in-out"}},defaultValue:"ease-in-out"},dataKey:{description:"Decides how to extract the value of this ErrorBar from the data:\n- `string`: the name of the field in the data object;\n- `number`: the index of the field in the data;\n- `function`: a function that receives the data object and returns the value of this ErrorBar.\n\nThe error values can be a single value for symmetric error bars;\nor an array of a lower and upper error value for asymmetric error bars.",table:{type:{summary:"DataKey<DataPointType, DataValueType>"},category:"General"}},direction:{description:`Direction of the error bar. Usually determined by chart layout, except in Scatter chart.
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
