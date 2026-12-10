import{R as r}from"./iframe-BzgKEwhb.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BempXs4y.js";import{S as s}from"./ScatterChart-DNNthk5q.js";import{C as d}from"./CartesianGrid-D_XpccUb.js";import{X as c}from"./XAxis-De6FTZ2y.js";import{Y as y}from"./YAxis-DcuHJEGT.js";import{S as h}from"./Scatter-CWxMBP3a.js";import{E as e}from"./ErrorBar-3hejObAK.js";import{T as u}from"./Tooltip-Chnxx9r7.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DVJr0j6P.js";import"./zIndexSlice-CWAGUkAq.js";import"./resolveDefaultProps-CE1_p5bd.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D1ndK_cd.js";import"./index-C_4xm7Mp.js";import"./index-FLxcZdvu.js";import"./axisSelectors-Rszag51z.js";import"./polarAxisSelectors-BHIxFa51.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-NrMlH5KJ.js";import"./index-CmderH_m.js";import"./renderedTicksSlice-CLT4b79e.js";import"./index-DVvPtIbM.js";import"./fillDefinitions-B96j-4J2.js";import"./CartesianChart-D3CuJ1n9.js";import"./chartDataContext-C8SLl799.js";import"./CategoricalChart-CSSBCepN.js";import"./CartesianAxis-BPnO_eol.js";import"./tags-1ets24TJ.js";import"./Layer-D6M9gH1C.js";import"./Text-B09C92r2.js";import"./ZIndexLayer-Cx3U76Ry.js";import"./Label-CfOV_puI.js";import"./types-zcwJZOiV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-CG9I44gj.js";import"./activeStyles-DENN3CJP.js";import"./useAnimationId-CB2saSGJ.js";import"./Curve-CbxZBeaH.js";import"./step-ldFD3-jw.js";import"./path-BBMZd4YL.js";import"./tooltipContext-tkJeP4BI.js";import"./Symbols-B2BEC6Na.js";import"./symbol-B0m3QoYH.js";import"./ActiveShapeUtils-D-kmlPHy.js";import"./ErrorBarContext-JqEUacO_.js";import"./SetGraphicalItem--9vUxmSu.js";import"./useEffectiveDataKey-D7pMUO0s.js";import"./CSSTransitionAnimate-CmDNj8Ap.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Ie-6erU7.js";import"./Rectangle-C8vFgVPx.js";import"./Sector-D3X4FbJa.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
