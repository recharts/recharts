import{R as r}from"./iframe-TePIxSql.js";import{g as s}from"./utils-ePvtT4un.js";import{E as i}from"./ErrorBar-Bqz2lXZ9.js";import{R as p}from"./zIndexSlice-mXjMd11W.js";import{S as l}from"./ScatterChart-DmPO71-j.js";import{C as u}from"./CartesianGrid-Bud5YCYE.js";import{X as y}from"./XAxis-BSDS5UU6.js";import{Y as c}from"./YAxis-DFLkgane.js";import{S as d}from"./Scatter-DEK1XwOo.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-BmT2zrpG.js";import"./resolveDefaultProps-B40xLmoh.js";import"./get-DkFe6FfX.js";import"./ErrorBarContext-Cjl1VgU6.js";import"./RechartsWrapper-CHCTk-FV.js";import"./axisSelectors-Bl1Uvdyp.js";import"./redux-toolkit.esm-BoeXorXw.js";import"./index-BX-0FK-z.js";import"./index-DnU7MC24.js";import"./viewport-CoUNEuAt.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BPnoGM86.js";import"./index-ClMsjAiF.js";import"./renderedTicksSlice-BvmhM-hi.js";import"./index-DPXaj-Ns.js";import"./fillDefinitions-DSiKr5Yq.js";import"./dataEntryStyles-BCnlLyFm.js";import"./Label-Cwa8APwi.js";import"./Text-Cza809Kh.js";import"./ZIndexLayer-CLqUXpql.js";import"./CSSTransitionAnimate-MuRI25xI.js";import"./useAnimationId-DFCTbVkA.js";import"./util-Dxo8gN5i.js";import"./zoomAnimationRegistry-BR7Hstvk.js";import"./CartesianChart-CZNN-sEH.js";import"./chartDataContext-BkBYCvjE.js";import"./CategoricalChart-Dkos94GK.js";import"./getTicks-CNisimwa.js";import"./CartesianAxis-6xEcO28-.js";import"./tags-1ets24TJ.js";import"./types-Bx3wykIu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./tooltipContext-DWpJlWfi.js";import"./Curve-DNt5XYHW.js";import"./step-Cz87JRMM.js";import"./path-BBMZd4YL.js";import"./Symbols-BdarnX1D.js";import"./symbol-D-hoXxMK.js";import"./ActiveShapeUtils-DMHAcSYP.js";import"./activeRowSelectors-DQPNqsip.js";import"./activeStyles-BGV4sqyK.js";import"./SetGraphicalItem-dp8pD0-w.js";import"./useEffectiveDataKey-CFL4MbsO.js";const h=[{x:45,y:100,z:150,errorY:[30,20],errorX:5},{x:100,y:200,z:200,errorY:[20,30],errorX:3},{x:120,y:100,z:260,errorY:20,errorX:[5,3]},{x:170,y:300,z:400,errorY:[15,18],errorX:4},{x:140,y:250,z:280,errorY:23,errorX:[6,7]},{x:150,y:400,z:500,errorY:[21,10],errorX:4},{x:110,y:280,z:200,errorY:21,errorX:[5,6]}],n={animationBegin:{control:{type:"number"},table:{type:{summary:"number"},category:"Animation",defaultValue:{summary:"0"}},defaultValue:0},animationDuration:{control:{type:"number"},table:{type:{summary:"number"},category:"Animation",defaultValue:{summary:"400"}},defaultValue:400},animationEasing:{table:{type:{summary:'"ease" | "ease-in" | "ease-in-out" | "ease-out" | "linear" | "spring" | EasingFunction | `cubic-bezier(${number},${number},${number},${number})`'},category:"Animation",defaultValue:{summary:"ease-in-out"}},defaultValue:"ease-in-out"},dataKey:{description:"Decides how to extract the value of this ErrorBar from the data:\n- `string`: the name of the field in the data object;\n- `number`: the index of the field in the data;\n- `function`: a function that receives the data object and returns the value of this ErrorBar.\n\nThe error values can be a single value for symmetric error bars;\nor an array of a lower and upper error value for asymmetric error bars.",table:{type:{summary:"DataKey<DataPointType, DataValueType>"},category:"General"}},direction:{description:`Direction of the error bar. Usually determined by chart layout, except in Scatter chart.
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
