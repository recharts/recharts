import{R as r}from"./iframe-9dimDRbs.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-DEvV8CfA.js";import{S as p}from"./ScatterChart-CxSUDfD4.js";import{C as d}from"./CartesianGrid-BKi82UfR.js";import{X as c}from"./XAxis-DChM2wxA.js";import{Y as y}from"./YAxis-DlR-IBRz.js";import{S as h}from"./Scatter-5Ek7UZq9.js";import{E as e}from"./ErrorBar-DO5vwi7h.js";import{T as u}from"./Tooltip-CXtWbe9j.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-PIHj1eKH.js";import"./zIndexSlice-CA52WGCM.js";import"./resolveDefaultProps-BZQcNEp_.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-WucTIvFS.js";import"./index-DqxT69DU.js";import"./index-BWZU5y1p.js";import"./axisSelectors-Dv_RMi7D.js";import"./polarAxisSelectors-CUOHaukS.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DDnCjfm7.js";import"./index-JH9eFS48.js";import"./index-B8BKS_R7.js";import"./renderedTicksSlice-DynDjm_6.js";import"./index-VIR2RY1v.js";import"./fillDefinitions-22Eepq5d.js";import"./CartesianChart-BaVZPph9.js";import"./chartDataContext-D37zcvdO.js";import"./CategoricalChart-9WF0woqc.js";import"./CartesianAxis-Dex3VUHs.js";import"./Layer-CGb1Oe4R.js";import"./Text-BApyLlaL.js";import"./ZIndexLayer-3W01pfce.js";import"./Label-S0vx2FEe.js";import"./types-Bs-PbNKN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-B-kQefHO.js";import"./activeStyles-C35eZFll.js";import"./useAnimationId-CzFlcZg8.js";import"./Curve-DXztL6Hy.js";import"./step-BNKJ9g7I.js";import"./path-BBMZd4YL.js";import"./tooltipContext-Cyagw3PL.js";import"./Symbols-DyHYLF0v.js";import"./symbol-Ct_kXecO.js";import"./ActiveShapeUtils-D1I1WOfB.js";import"./ErrorBarContext-mNLdTt0r.js";import"./SetGraphicalItem-DWzlLDtC.js";import"./useEffectiveDataKey-DgH2wrFm.js";import"./useZoomAwareAnimation-q8aUBeoU.js";import"./CSSTransitionAnimate--KDEFy_D.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-zvfKWOzB.js";import"./uniqBy-B91X2Ph7.js";import"./iteratee-D-Wb5O3T.js";import"./isArguments-D_mRQkS-.js";import"./Cross-hUa0IALf.js";import"./Rectangle-CJtghB38.js";import"./Sector-B5pAqfc2.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
