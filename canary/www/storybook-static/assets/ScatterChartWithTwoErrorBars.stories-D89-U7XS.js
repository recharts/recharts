import{R as r}from"./iframe-B4e8_k8Z.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-Swog3-tO.js";import{S as p}from"./ScatterChart-DGRWhfNr.js";import{C as d}from"./CartesianGrid-BncJVt5C.js";import{X as c}from"./XAxis-BYsLajHC.js";import{Y as y}from"./YAxis-Dm54rH_o.js";import{S as h}from"./Scatter-B-VsNDPh.js";import{E as e}from"./ErrorBar-B6KivbL7.js";import{T as u}from"./Tooltip-D_f-lpUa.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CKHh1376.js";import"./zIndexSlice-CdlBxSeW.js";import"./resolveDefaultProps-BgemFMKB.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Dhm7iTLn.js";import"./index-iIR_zHwd.js";import"./index-DpFMyQ87.js";import"./axisSelectors-Br9S66F8.js";import"./polarAxisSelectors-6whLT6Mp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C5NX7GHh.js";import"./index-CcYi9a6Y.js";import"./index-D96XhJbk.js";import"./renderedTicksSlice-BCxo11J8.js";import"./index-D2WG-wpD.js";import"./fillDefinitions-D5qW5ZdU.js";import"./CartesianChart-HAClk8o5.js";import"./chartDataContext-CxatgtEH.js";import"./CategoricalChart-BE7flgFR.js";import"./CartesianAxis-CqyG1uVc.js";import"./Layer-Ba4bblTP.js";import"./Text-0crEHsOY.js";import"./ZIndexLayer-CBibagxX.js";import"./Label-DK8EA1j0.js";import"./types-efI9PxDn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-DYAHFhb6.js";import"./activeStyles-BzeVopT9.js";import"./useAnimationId-Dm8jPfkV.js";import"./Curve-BpAXyjK6.js";import"./step-BNvFNA-I.js";import"./path-BBMZd4YL.js";import"./tooltipContext-CTzhD-1U.js";import"./Symbols-DQ_wxBQu.js";import"./symbol-Bkvv5tWw.js";import"./ActiveShapeUtils-D-JFQi7z.js";import"./ErrorBarContext-CmEF10v0.js";import"./SetGraphicalItem-CE_nEu8n.js";import"./useEffectiveDataKey-txqzgvTQ.js";import"./useZoomAwareAnimation-B2_tsgt1.js";import"./CSSTransitionAnimate-CqupEehK.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-C_16YJ9-.js";import"./uniqBy-CLE_7zQF.js";import"./iteratee-BEJbGocR.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DNe7fAo9.js";import"./Rectangle-DdgYYmhH.js";import"./Sector-VO2GY_Lv.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Sr as __namedExportsOrder,Ar as default};
