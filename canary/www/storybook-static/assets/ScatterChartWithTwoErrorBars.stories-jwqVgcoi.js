import{R as r}from"./iframe-CWoGHxf8.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-Swog3-tO.js";import{S as p}from"./ScatterChart-BKtOVIQJ.js";import{C as d}from"./CartesianGrid-xDglbGY6.js";import{X as c}from"./XAxis-DrCM7Dxi.js";import{Y as y}from"./YAxis-BTGC2KHI.js";import{S as h}from"./Scatter-DRJmfWWE.js";import{E as e}from"./ErrorBar-DzxUVso4.js";import{T as u}from"./Tooltip-CjABTX6W.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CeBqwotp.js";import"./zIndexSlice-BQX3XsHd.js";import"./resolveDefaultProps-D8kwQDZ0.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DAvHi9Tt.js";import"./index-qq_kMHS9.js";import"./index-ls4pvsPr.js";import"./axisSelectors-BXC-MjEC.js";import"./polarAxisSelectors-DBTLOwpK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-4_dKfFtP.js";import"./index-Lu2Mpd1b.js";import"./index-ewOs-ZSe.js";import"./renderedTicksSlice-Dzr_8ptJ.js";import"./index-D93Ue2bV.js";import"./fillDefinitions-CHN_OuMN.js";import"./CartesianChart-CXI-ZOTq.js";import"./chartDataContext-BIx7qMNO.js";import"./CategoricalChart-f5ggZM58.js";import"./CartesianAxis-OaNfMQKj.js";import"./Layer-DRjEr_2A.js";import"./Text-CJoMYxzc.js";import"./ZIndexLayer-ClJp8mwf.js";import"./Label-Cg31yUBV.js";import"./types-Cf-rVkLv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-Dvcctz1G.js";import"./activeStyles-BmJB1i1X.js";import"./useAnimationId-CdcjNWK2.js";import"./Curve-Bkx2dWkd.js";import"./step-C339qX4z.js";import"./path-BBMZd4YL.js";import"./tooltipContext-B2kl5yG3.js";import"./Symbols-CDcTmsbC.js";import"./symbol-BTK5Jv-4.js";import"./ActiveShapeUtils-BqAgBTuq.js";import"./ErrorBarContext-DioXmZz5.js";import"./SetGraphicalItem-BarT5RdL.js";import"./useEffectiveDataKey-BOAKXZKE.js";import"./useZoomAwareAnimation-mTujtTql.js";import"./CSSTransitionAnimate-DzPTtGRh.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-BaVqDOD-.js";import"./uniqBy-BN83keGp.js";import"./iteratee-BQjqfse2.js";import"./isArguments-D_mRQkS-.js";import"./Cross-CWoUiso4.js";import"./Rectangle-CouTGaC8.js";import"./Sector-BNQbcxQG.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
