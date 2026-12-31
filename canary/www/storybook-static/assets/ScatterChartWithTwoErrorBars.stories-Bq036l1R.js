import{R as r}from"./iframe-DTfEeFto.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as p}from"./ScatterChart-DfvivGwD.js";import{C as d}from"./CartesianGrid-CBXJTBaI.js";import{X as c}from"./XAxis-Cgg5d0C5.js";import{Y as y}from"./YAxis-C2Nmyrdm.js";import{S as h}from"./Scatter-CpY2nlNC.js";import{E as e}from"./ErrorBar-BPUtKKTZ.js";import{T as u}from"./Tooltip-DO_GMNfl.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DYxjjx4V.js";import"./zIndexSlice-Cg58obLu.js";import"./resolveDefaultProps-DQy8XUn1.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CT0s6WDP.js";import"./index-CUNUsLQT.js";import"./index-gcdgHaA2.js";import"./axisSelectors-9xBTEbUf.js";import"./viewport-O-ppI94m.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BgS77ON4.js";import"./index-Be0hkgwO.js";import"./renderedTicksSlice-DWNqa6FP.js";import"./index-BGMOGEBk.js";import"./fillDefinitions-DMeigv86.js";import"./CartesianChart-CRda_dbL.js";import"./chartDataContext-CNX-5YIi.js";import"./CategoricalChart-nQRLx7mo.js";import"./getTicks-TNNrF0sa.js";import"./Text-BbWp-Dz1.js";import"./ZIndexLayer-DxZJWm-z.js";import"./CartesianAxis-BhxLPPuz.js";import"./tags-1ets24TJ.js";import"./Layer-Bqy9erto.js";import"./Label-BE9uO_KR.js";import"./types-BlJhfur3.js";import"./zoomAnimationRegistry-CbmQW6bh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-DGL1kSzA.js";import"./tooltipContext-DuYbhi6Y.js";import"./Curve-BBnenkL0.js";import"./step-Cppt8peE.js";import"./path-BBMZd4YL.js";import"./Symbols-JPxVz4xq.js";import"./symbol-BerARNV5.js";import"./ActiveShapeUtils-lWO2HS4V.js";import"./ErrorBarContext-D-YfKugZ.js";import"./activeRowSelectors-CiHxbQBs.js";import"./activeStyles-BpODipD5.js";import"./useAnimationId-fW3QnV2t.js";import"./SetGraphicalItem-Nd5hWh7W.js";import"./useEffectiveDataKey-CPvKL9u8.js";import"./CSSTransitionAnimate-CgvfvPKW.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DTyHQKDM.js";import"./Rectangle-VVbcYAZO.js";import"./Sector-CvCMAGSx.js";const Sr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Dr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Dr as __namedExportsOrder,Sr as default};
