import{R as r}from"./iframe-CRrtfLb2.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-Dbn2gTVx.js";import{C as d}from"./CartesianGrid-2p0l8dr8.js";import{X as c}from"./XAxis-C2XqqMvF.js";import{Y as y}from"./YAxis-BuPeFTcG.js";import{S as h}from"./Scatter-DGoZ5lPT.js";import{E as e}from"./ErrorBar-Br-vq8ml.js";import{T as u}from"./Tooltip-x2kI0JaU.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BkrK1w_b.js";import"./zIndexSlice-DTennfb0.js";import"./resolveDefaultProps-CZliy3Eh.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CBmRjKgy.js";import"./index-BWgMsIID.js";import"./index-B86t54Lb.js";import"./axisSelectors-BbN-aiTN.js";import"./polarAxisSelectors-T7pm0ai7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BJ9xiaff.js";import"./index-BXaRdbp6.js";import"./index-B2xiNQZx.js";import"./renderedTicksSlice-BI2r8plP.js";import"./index-CEtFUDdL.js";import"./fillDefinitions-B31WjzfM.js";import"./CartesianChart-Dr5R05_5.js";import"./chartDataContext-DBrzHQCk.js";import"./CategoricalChart-AheZGmKc.js";import"./CartesianAxis-BWyYVp5_.js";import"./Layer-DX22OSDY.js";import"./Text-B9Feafql.js";import"./ZIndexLayer-CzeZzYU2.js";import"./Label-D_JyEHev.js";import"./types-LHbqd5Q6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-Dq-wLSxL.js";import"./activeStyles-yGRqoWaX.js";import"./useAnimationId-sW8ssOqG.js";import"./Curve-CZ443dfh.js";import"./step-QK9Rgwb-.js";import"./path-BBMZd4YL.js";import"./tooltipContext-Ds2VE1H3.js";import"./Symbols-D74qAl5E.js";import"./symbol-CJ0F7eu2.js";import"./ActiveShapeUtils-D6PZYCSO.js";import"./ErrorBarContext-ye2If_3x.js";import"./SetGraphicalItem-DTO0B6c9.js";import"./useEffectiveDataKey-CnDZGNm2.js";import"./CSSTransitionAnimate-CFg7q_dW.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-C0mbc2iN.js";import"./uniqBy-DEWK_Qep.js";import"./iteratee-ysgXis6-.js";import"./isArguments-yB-y1yaH.js";import"./Cross-CEOplaVK.js";import"./Rectangle-CfZiWsmZ.js";import"./Sector-fLzV7hI9.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
