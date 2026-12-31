import{R as r}from"./iframe-BfRGPKLQ.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as p}from"./ScatterChart-C5SQuWR6.js";import{C as d}from"./CartesianGrid-DQFH5u4A.js";import{X as c}from"./XAxis-TuDhkEOP.js";import{Y as y}from"./YAxis-C7vXWeFp.js";import{S as h}from"./Scatter-8FejSksl.js";import{E as e}from"./ErrorBar-ChoDf2Jq.js";import{T as u}from"./Tooltip-k2FrlzUt.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BqMTOqeH.js";import"./zIndexSlice-Bu-NM4GC.js";import"./resolveDefaultProps-C_Lgy1ay.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CEzmXQei.js";import"./index-CFllRAwO.js";import"./index-B9s4mQUi.js";import"./axisSelectors-Bsx-xvtO.js";import"./viewport-2fOOKqPt.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DSQj_q8-.js";import"./index-DlYgn_1-.js";import"./renderedTicksSlice-CNB3-SbT.js";import"./index-CWVZVKct.js";import"./fillDefinitions-Bmb-EJ1V.js";import"./CartesianChart-CjUVrEYX.js";import"./chartDataContext-CBqoVFju.js";import"./CategoricalChart-DQONQlFO.js";import"./getTicks-BwWk7RBL.js";import"./Text-BHdSde-d.js";import"./ZIndexLayer-CRyqotxg.js";import"./CartesianAxis-AdejfTf9.js";import"./tags-1ets24TJ.js";import"./Layer-Bz2xmqrs.js";import"./Label-C8AXV86s.js";import"./types-DyXSNauQ.js";import"./zoomAnimationRegistry-BRqCAX8H.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-DQgJ28as.js";import"./tooltipContext-2bN7Sfd9.js";import"./Curve-Cn5AZNM2.js";import"./step-CNfiRDhP.js";import"./path-BBMZd4YL.js";import"./Symbols-7X4rGx3n.js";import"./symbol-Ryv2FHI8.js";import"./ActiveShapeUtils-D08k6JDk.js";import"./ErrorBarContext-thBd6akJ.js";import"./activeRowSelectors-Ct_l6xDz.js";import"./activeStyles-BihZL2yT.js";import"./useAnimationId-CtIpsBFP.js";import"./SetGraphicalItem-kgAWV5vp.js";import"./useEffectiveDataKey-B4YVjAgl.js";import"./CSSTransitionAnimate-j5RM5Jik.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-i8PKlBwn.js";import"./Rectangle-D-DRlKka.js";import"./Sector-g1KXo7a2.js";const Sr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Dr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
