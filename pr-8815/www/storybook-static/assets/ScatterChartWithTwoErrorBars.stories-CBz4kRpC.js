import{R as r}from"./iframe-B5wG1DGO.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as p}from"./ScatterChart-DUFV8aKf.js";import{C as d}from"./CartesianGrid-BZTTHPY2.js";import{X as c}from"./XAxis-C8Db6NYA.js";import{Y as y}from"./YAxis-BdgW7t21.js";import{S as h}from"./Scatter-DT0TqyN4.js";import{E as e}from"./ErrorBar-Dp2a-NMG.js";import{T as u}from"./Tooltip-GRj5thmk.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CL9iIAay.js";import"./zIndexSlice-BM200zDc.js";import"./resolveDefaultProps-BaSANxdI.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BtOZLqQ0.js";import"./index-Qhu_1pLA.js";import"./index-bUMrhyZ4.js";import"./axisSelectors-CKO7CUbO.js";import"./polarAxisSelectors-BXQ1dtKL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CBsBZjPB.js";import"./index-D1_TVXRM.js";import"./renderedTicksSlice-C36e-KjR.js";import"./index-BOrYv3rA.js";import"./fillDefinitions-CcG4_QtB.js";import"./CartesianChart-D29VpMv5.js";import"./chartDataContext-CieJVtGw.js";import"./CategoricalChart-CEIAQh29.js";import"./CartesianAxis-35m535Pc.js";import"./tags-1ets24TJ.js";import"./Layer-BPxUxepr.js";import"./Text-eWp_mWh1.js";import"./ZIndexLayer-BSNLlyjO.js";import"./Label-CaNWQqC0.js";import"./types-6k351zsd.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-DO9xqNSu.js";import"./tooltipContext-C-zHGUk2.js";import"./Curve-CR_t1Vdr.js";import"./step-DuTFZaa4.js";import"./path-BBMZd4YL.js";import"./Symbols-Ba0r_Io5.js";import"./symbol-Ditm2VKR.js";import"./ActiveShapeUtils-zKj-fEko.js";import"./ErrorBarContext-BQhomEbq.js";import"./activeStyles-CyAFJtGg.js";import"./useAnimationId-CAkIchYa.js";import"./SetGraphicalItem-B2v-n5Ay.js";import"./useEffectiveDataKey-DGa-17PP.js";import"./zoomAnimationRegistry-CHBHgBrD.js";import"./CSSTransitionAnimate-DhNvG8Qi.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CVL1cjYM.js";import"./Rectangle-BNDZEr_s.js";import"./Sector-js99PFak.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Ar as __namedExportsOrder,Yr as default};
