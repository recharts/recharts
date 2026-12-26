import{R as r}from"./iframe-B1GEy8LO.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as p}from"./ScatterChart-BDWf6c6l.js";import{C as d}from"./CartesianGrid-C6gg1Om1.js";import{X as c}from"./XAxis-Cr0NE0-I.js";import{Y as y}from"./YAxis-B34_6Dfy.js";import{S as h}from"./Scatter-DrxrwjdM.js";import{E as e}from"./ErrorBar-DNm13xT8.js";import{T as u}from"./Tooltip-8pMhsHtB.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-GvrVyg8T.js";import"./zIndexSlice-DMs_egzU.js";import"./resolveDefaultProps-BHJYzkYC.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D5zmdqBX.js";import"./index-DG29mQpB.js";import"./index-C-wc5kZe.js";import"./axisSelectors-CwJ2V8Lg.js";import"./polarAxisSelectors-BXobOe4k.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BG9IN9RN.js";import"./index-C1XdGmB1.js";import"./renderedTicksSlice-pc9PGHSK.js";import"./index-DhPJic6S.js";import"./fillDefinitions-BS8yEFRs.js";import"./CartesianChart-lMt2xerB.js";import"./chartDataContext-B5cGRl9E.js";import"./CategoricalChart-CuB5bLZy.js";import"./CartesianAxis-BBZrv-MR.js";import"./tags-1ets24TJ.js";import"./Layer-B_6w2QdE.js";import"./Text-pZEe5Gvt.js";import"./ZIndexLayer-DDDX7Xyh.js";import"./Label-DDIn_x__.js";import"./types-Bf7_w6vB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-NX5WLjqA.js";import"./tooltipContext-CnBNZKS2.js";import"./Curve-BZQ11izg.js";import"./step-C21CcBBw.js";import"./path-BBMZd4YL.js";import"./Symbols-D0PCVm2V.js";import"./symbol-Bl5Pdrm_.js";import"./ActiveShapeUtils-B2qmIpii.js";import"./ErrorBarContext-B_Wy78u-.js";import"./activeStyles-DiZ59SwP.js";import"./useAnimationId-BOz-ec0D.js";import"./SetGraphicalItem-DeB2VrGf.js";import"./useEffectiveDataKey-BlgKINjO.js";import"./zoomAnimationRegistry-CvSJ8A2c.js";import"./CSSTransitionAnimate-1r0-P_CG.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DBw5El0E.js";import"./Rectangle-BqfaFqCD.js";import"./Sector-yVECaiXG.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
