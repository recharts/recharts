import{R as r}from"./iframe-DyBV2mI_.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-ES4qJMzI.js";import{S as p}from"./ScatterChart-COr5wUDI.js";import{C as d}from"./CartesianGrid-D_FntMay.js";import{X as c}from"./XAxis-BbyLJeEy.js";import{Y as y}from"./YAxis-Chcdw-Xp.js";import{S as h}from"./Scatter-CsJzLjzG.js";import{E as e}from"./ErrorBar-I_A5KwO6.js";import{T as u}from"./Tooltip-BKcl3Bar.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BIsW3x3q.js";import"./zIndexSlice-DLfQjP_w.js";import"./resolveDefaultProps-CDX6pAov.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-FB-WAGaG.js";import"./index-Dt6eFUPw.js";import"./index-BVPnsByl.js";import"./axisSelectors-BQ1z9j9P.js";import"./polarAxisSelectors-DzNhBx7U.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-7JpMUGO3.js";import"./index-DRD6jef1.js";import"./index-dAAr4Ymw.js";import"./renderedTicksSlice--l3f3Bwo.js";import"./index-BaK4wFtT.js";import"./fillDefinitions-CW2CjTmB.js";import"./CartesianChart-BrnS5PnU.js";import"./chartDataContext-OhPEEELT.js";import"./CategoricalChart-CeOKTw1D.js";import"./CartesianAxis-CBan6fv_.js";import"./Layer-Dx0NtBQ5.js";import"./Text-BS3g4wrc.js";import"./ZIndexLayer-1JmuSZOQ.js";import"./Label-62X-Fp1o.js";import"./types-Blkc_O9S.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-C6zY_ed5.js";import"./activeStyles-DbxuyozD.js";import"./useAnimationId-D4-u5QNn.js";import"./Curve-BIV2Q90l.js";import"./step-u6Vpgo-8.js";import"./path-BBMZd4YL.js";import"./tooltipContext-CJ0AFRxE.js";import"./Symbols-DzqTWIyH.js";import"./symbol-BdPgkXNH.js";import"./ActiveShapeUtils-CPiHb3xD.js";import"./ErrorBarContext-B7O_0930.js";import"./SetGraphicalItem-C7b2sY1B.js";import"./useEffectiveDataKey-DcDuexdL.js";import"./useZoomAwareAnimation-dxsJOMhW.js";import"./CSSTransitionAnimate-DRGSgNo0.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-BVj7rgpd.js";import"./uniqBy-DjZs61Ks.js";import"./iteratee-BCJVgWEt.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BSNwyEJC.js";import"./Rectangle-DiQddJAK.js";import"./Sector-DCx6d8uE.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
