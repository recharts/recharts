import{R as r}from"./iframe-B-uF-wJx.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-dNzit3Tn.js";import{C as d}from"./CartesianGrid-DV6Cwjh4.js";import{X as c}from"./XAxis-Cu_Xva_M.js";import{Y as y}from"./YAxis-BtPoWC3U.js";import{S as h}from"./Scatter-CH46xbPa.js";import{E as e}from"./ErrorBar-BSuHnbBa.js";import{T as u}from"./Tooltip-DuPkbDJM.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DcXV51UA.js";import"./zIndexSlice-BEpRwGy4.js";import"./resolveDefaultProps-Czughh5j.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BTnKKgoa.js";import"./index-BilgLi2K.js";import"./index-CLxsFS5W.js";import"./axisSelectors-R98-G32A.js";import"./polarAxisSelectors-BM37Ha8E.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CY0Kt1Ei.js";import"./index-ClD3C6Me.js";import"./renderedTicksSlice-CRcD_9Kk.js";import"./index-BXP4hkV0.js";import"./fillDefinitions-DinXLPXi.js";import"./CartesianChart-DG_VhSij.js";import"./chartDataContext-BSMA2TOA.js";import"./CategoricalChart-D8GbXIGz.js";import"./CartesianAxis-BR8KsJ_m.js";import"./tags-1ets24TJ.js";import"./Layer-gwH-5kN2.js";import"./Text-Dm286XJw.js";import"./ZIndexLayer-D_65TuzC.js";import"./Label-2MAp4-QO.js";import"./types-BkQw3Fdx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-BjyICNiQ.js";import"./activeStyles-m18c-ocS.js";import"./useAnimationId-0L3ZWOVW.js";import"./Curve-3Sdhq4cl.js";import"./step-DtjYkQof.js";import"./path-BBMZd4YL.js";import"./tooltipContext-Bq64JspU.js";import"./Symbols-Cxt4iHYR.js";import"./symbol-Bqs9bgPy.js";import"./ActiveShapeUtils-D0d5oSyD.js";import"./ErrorBarContext-D6C8IQDU.js";import"./SetGraphicalItem-R4NfKKel.js";import"./useEffectiveDataKey-B5oGExmp.js";import"./CSSTransitionAnimate-Cl_zl1py.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DTAU6-Ua.js";import"./Rectangle-D8BZZpz4.js";import"./Sector-zvFcZziI.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
