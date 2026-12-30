import{R as r}from"./iframe-BN7wD5hs.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as p}from"./ScatterChart-CW9XVwwF.js";import{C as d}from"./CartesianGrid-CV-lReSG.js";import{X as c}from"./XAxis-BS3UX64C.js";import{Y as y}from"./YAxis-BeMuw8Od.js";import{S as h}from"./Scatter-DfOQgBLK.js";import{E as e}from"./ErrorBar-DrZy3Jet.js";import{T as u}from"./Tooltip-BcJ0gRx7.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C1g9ocGv.js";import"./zIndexSlice-D4dA3IXZ.js";import"./resolveDefaultProps-Dt6X-qd0.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DFVCzRxb.js";import"./index-CmkkOedA.js";import"./index-CjxCcM-W.js";import"./axisSelectors-BeeOIKqV.js";import"./viewport-C8EEdr0i.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C8Lq5t3i.js";import"./index-DNBQX9N7.js";import"./renderedTicksSlice-BlTliyMa.js";import"./index-Uc7XPhJa.js";import"./fillDefinitions-Tku9J-tY.js";import"./CartesianChart-BvJ8LFnC.js";import"./chartDataContext-1SZEkFBQ.js";import"./CategoricalChart-DdepnSNy.js";import"./getTicks-Dmtt47Fw.js";import"./Text-D9rCtmBd.js";import"./ZIndexLayer-DOh4SXN8.js";import"./CartesianAxis-BHZkA_7C.js";import"./tags-1ets24TJ.js";import"./Layer-DtgHBlqx.js";import"./Label-DrudBilM.js";import"./types-sauSDw9q.js";import"./zoomAnimationRegistry-2H-nTYD-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-BKwjkqCe.js";import"./tooltipContext-B3AT2mZh.js";import"./Curve-BzQYd4kL.js";import"./step-aAZZi_k3.js";import"./path-BBMZd4YL.js";import"./Symbols-CpHDgMLx.js";import"./symbol-DY-D89TU.js";import"./ActiveShapeUtils-gxBRvWjD.js";import"./ErrorBarContext-BjElu6Ur.js";import"./activeRowSelectors-CH2RyQMx.js";import"./activeStyles-FSHZC1UF.js";import"./useAnimationId-BmQCDZJP.js";import"./SetGraphicalItem-BH2-ZyWu.js";import"./useEffectiveDataKey-C_8svSzN.js";import"./CSSTransitionAnimate-CXanyDH1.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-S-aHQT1f.js";import"./Rectangle-BBxsxqTn.js";import"./Sector-B-n8c94Q.js";const Sr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Dr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
