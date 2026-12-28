import{R as r}from"./iframe-B2HJRddD.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as p}from"./ScatterChart-CfVgWR-3.js";import{C as d}from"./CartesianGrid-Cj2hejxr.js";import{X as c}from"./XAxis-Cf11qEV7.js";import{Y as y}from"./YAxis-DoVP4P03.js";import{S as h}from"./Scatter-DktD0HSU.js";import{E as e}from"./ErrorBar-Do29YV6l.js";import{T as u}from"./Tooltip-B0PJY_Hu.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CVNXst8d.js";import"./zIndexSlice-BaUi1N5-.js";import"./resolveDefaultProps-BS3ZAdix.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C7x_AV8W.js";import"./index-CseYzCRu.js";import"./index-D-m82wu1.js";import"./axisSelectors-CYfWtbxo.js";import"./viewport-BR2qIgvI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DFYGoxIb.js";import"./index-BVy85YJh.js";import"./renderedTicksSlice-BF-iAQRM.js";import"./index-BnPLln7N.js";import"./fillDefinitions-BObgRjHo.js";import"./CartesianChart-BsiGU-Nt.js";import"./chartDataContext-BjuNNiYj.js";import"./CategoricalChart-BG80yA2q.js";import"./getTicks-B3Uyjiqj.js";import"./Text-C-LL-jo3.js";import"./ZIndexLayer-CS0glqdE.js";import"./CartesianAxis-BTDKKWJR.js";import"./tags-1ets24TJ.js";import"./Layer-CuyqkztB.js";import"./Label-CWY2AxTa.js";import"./types-BBa64_5b.js";import"./zoomAnimationRegistry-B6uDAL3A.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-Bq4YsdUc.js";import"./tooltipContext-C8UNn6Kr.js";import"./Curve-CV3cOgPE.js";import"./step-DnrBZ0Gg.js";import"./path-BBMZd4YL.js";import"./Symbols-BQZ7jrZF.js";import"./symbol-C7q6345V.js";import"./ActiveShapeUtils-CtXZC9FN.js";import"./ErrorBarContext-Bn7QRHyp.js";import"./activeRowSelectors-CFEEeJje.js";import"./activeStyles-CQ6_CYjI.js";import"./useAnimationId-BXhMw-h2.js";import"./SetGraphicalItem-BF6VcePp.js";import"./useEffectiveDataKey-B7PWYqvQ.js";import"./CSSTransitionAnimate-BLu3Cy2x.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-nbbIZiSk.js";import"./Rectangle-CHOqkIUz.js";import"./Sector-CJ_GOYd-.js";const Sr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Dr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
