import{R as r}from"./iframe-B3LSQdpQ.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BempXs4y.js";import{S as s}from"./ScatterChart-BQsATihj.js";import{C as d}from"./CartesianGrid-BhnxtSda.js";import{X as c}from"./XAxis-CWy95tc1.js";import{Y as y}from"./YAxis-CLwwTueh.js";import{S as h}from"./Scatter-D6ostXj_.js";import{E as e}from"./ErrorBar-Cjgv5_3u.js";import{T as u}from"./Tooltip-DV2SB7OK.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DtkpZqot.js";import"./zIndexSlice-CK00FNt_.js";import"./resolveDefaultProps-dSUr9fDv.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Fp8_sSco.js";import"./index-DL9ZzExH.js";import"./index-BVl9XFz5.js";import"./axisSelectors-B20kRv58.js";import"./polarAxisSelectors-CJsdd9_1.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DcTR9D5U.js";import"./index-BiUQOF8R.js";import"./renderedTicksSlice-Bu2khvFw.js";import"./index-DsFs3qvB.js";import"./fillDefinitions-BdMykd36.js";import"./CartesianChart-DiRudRrk.js";import"./chartDataContext-sf_rSMMK.js";import"./CategoricalChart-U6sFsHXS.js";import"./CartesianAxis-DtMdGMb8.js";import"./tags-1ets24TJ.js";import"./Layer-CJiz9fOk.js";import"./Text-BJTf-9vI.js";import"./ZIndexLayer-BkJGoYEE.js";import"./Label-De9GLug1.js";import"./types-D-ZaPEur.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-CNcvic2-.js";import"./activeStyles-CffjBx2s.js";import"./useAnimationId-C7GtEVaV.js";import"./Curve-CQBXLcXg.js";import"./step-54LS-tX-.js";import"./path-BBMZd4YL.js";import"./tooltipContext-CYTWLhta.js";import"./Symbols-BT6ISPBJ.js";import"./symbol-Ccc2thfI.js";import"./ActiveShapeUtils-CkiS4m_7.js";import"./ErrorBarContext-69BeR5xv.js";import"./SetGraphicalItem-CUIy5IUX.js";import"./useEffectiveDataKey-D5ADmrQN.js";import"./CSSTransitionAnimate-C81zY68_.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D6fXLH6D.js";import"./Rectangle-C7QtiGbr.js";import"./Sector-CZHysBOl.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
