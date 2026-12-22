import{R as r}from"./iframe-YRojpZqR.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-BsqYr-0b.js";import{C as d}from"./CartesianGrid-D6zjO5uR.js";import{X as c}from"./XAxis-DI0j-jOY.js";import{Y as y}from"./YAxis-zW7gn8JR.js";import{S as h}from"./Scatter-grm7T-Fy.js";import{E as e}from"./ErrorBar-D1R0RIJw.js";import{T as u}from"./Tooltip-Ci5jKg7K.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D6B26lYu.js";import"./zIndexSlice-C20P4L2e.js";import"./resolveDefaultProps-62OOc4tm.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DbPOJJUV.js";import"./index-LE_G74Dm.js";import"./index-DMtkOqsZ.js";import"./axisSelectors-DV1nqNCS.js";import"./polarAxisSelectors-BB7oyKCT.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DzwK9z8g.js";import"./index-C1EpU2z9.js";import"./renderedTicksSlice-Cq7MKuhQ.js";import"./index-BzNY-Tqq.js";import"./fillDefinitions-CCPPDIrh.js";import"./CartesianChart-DnGBX6H5.js";import"./chartDataContext-CU9qSJKX.js";import"./CategoricalChart-Cu4HRQIR.js";import"./CartesianAxis-D8D1leHC.js";import"./tags-1ets24TJ.js";import"./Layer-Ddt4mTvE.js";import"./Text-Cm_kI-Yz.js";import"./ZIndexLayer-Cb1Gwljt.js";import"./Label-DiiYbg1x.js";import"./types-B9Giey3p.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-D8J8GxMT.js";import"./tooltipContext-4hZiDydB.js";import"./Curve-CA622VxQ.js";import"./step-D5MSHlQh.js";import"./path-BBMZd4YL.js";import"./Symbols-PTLpi4vb.js";import"./symbol-C1oZW_6V.js";import"./ActiveShapeUtils-DADG7K7-.js";import"./ErrorBarContext-CjDlL4FN.js";import"./activeStyles-sHrhIgSt.js";import"./useAnimationId-lGFMVgfQ.js";import"./SetGraphicalItem-Blmfronm.js";import"./useEffectiveDataKey-Ce-kydxo.js";import"./CSSTransitionAnimate-C5_AFvyL.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DaKwoUnN.js";import"./Rectangle-A3JtGdaI.js";import"./Sector-D-NxMSep.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: (args: Args) => {
    const data = [{
      x: 100,
      y: 200,
      errorY: 30,
      errorX: 30
    }, {
      x: 120,
      y: 100,
      errorY: [500, 30],
      errorX: [200, 30]
    }, {
      x: 170,
      y: 300,
      errorY: [10, 20],
      errorX: 20
    }, {
      x: 140,
      y: 250,
      errorY: 30,
      errorX: 20
    }, {
      x: 150,
      y: 400,
      errorY: [20, 300],
      errorX: 30
    }, {
      x: 110,
      y: 280,
      errorY: 40,
      errorX: 40
    }];
    return <ScatterChart width={400} height={400} margin={{
      top: 20,
      right: 20,
      bottom: 20,
      left: 20
    }} layout={args.layout}>
        <CartesianGrid />
        <XAxis type="number" dataKey="x" name="stature" unit="cm" allowDataOverflow={args.allowDataOverflow} />
        <YAxis type="number" dataKey="y" name="weight" unit="kg" allowDataOverflow={args.allowDataOverflow} />
        <Scatter name="A school" data={data} fill="blue">
          {/* This ErrorBar does render, but it does not extend the domain of XAxis unfortunately */}
          <ErrorBar dataKey="errorX" width={2} strokeWidth={3} stroke="green" direction="x" />
          <ErrorBar dataKey="errorY" width={4} strokeWidth={2} stroke="red" direction="y" />
        </Scatter>
        <Tooltip cursor={{
        strokeDasharray: '3 3'
      }} />
      </ScatterChart>;
  },
  args: getStoryArgsFromArgsTypesObject(ScatterChartArgs),
  parameters: {
    controls: {
      include: ['layout', 'allowDataOverflow']
    }
  }
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Xr as __namedExportsOrder,Er as default};
