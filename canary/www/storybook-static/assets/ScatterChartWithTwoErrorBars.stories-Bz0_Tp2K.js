import{R as r}from"./iframe-DNVIKvRV.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-D-v9Zx7W.js";import{C as d}from"./CartesianGrid-CzbhuM4s.js";import{X as c}from"./XAxis-Bls4w4fQ.js";import{Y as y}from"./YAxis-D2_MfbSv.js";import{S as h}from"./Scatter-CLR5kGls.js";import{E as e}from"./ErrorBar-6NawV0Ju.js";import{T as u}from"./Tooltip-D3q6qndP.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CrOf8K3F.js";import"./zIndexSlice-EGKKax6F.js";import"./resolveDefaultProps-CLKDVvrg.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dbb46TLp.js";import"./index-BUiZeIds.js";import"./index-D1YPJHEp.js";import"./axisSelectors-DY9OCNGL.js";import"./polarAxisSelectors-CJlVdb_3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-COHWr3iQ.js";import"./index-DX4PbeDL.js";import"./renderedTicksSlice-DbVQCepV.js";import"./index-Cz5wHV_f.js";import"./fillDefinitions-DkIBoTBk.js";import"./CartesianChart-BFkG_t-n.js";import"./chartDataContext-Bebyjb2Y.js";import"./CategoricalChart-eTscwbQm.js";import"./CartesianAxis-DsAHcrfS.js";import"./tags-1ets24TJ.js";import"./Layer-R6JCKlsr.js";import"./Text-ImmwMpcx.js";import"./ZIndexLayer-Akpva6c8.js";import"./Label-Dd8TjELc.js";import"./types-BJ1EmATB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-C_mWPzfY.js";import"./tooltipContext-38u6rq6q.js";import"./Curve-CH8hJ7Xe.js";import"./step-CqJ3eBrJ.js";import"./path-BBMZd4YL.js";import"./Symbols-BOVOTdY_.js";import"./symbol-C8bgm2wu.js";import"./ActiveShapeUtils-BNzq39we.js";import"./ErrorBarContext-Btt-N7DT.js";import"./activeStyles-BQO_M73m.js";import"./useAnimationId-DXkSVqdj.js";import"./SetGraphicalItem-CPcgKfVN.js";import"./useEffectiveDataKey-CoFjAcli.js";import"./CSSTransitionAnimate-CjaErkZo.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CvD2DpIm.js";import"./Rectangle-rXKUPuYE.js";import"./Sector-Cn6rhVqP.js";const Xr={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Yr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Yr as __namedExportsOrder,Xr as default};
