import{R as r}from"./iframe-BTWM0r_p.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-HDYq_Kb_.js";import{C as d}from"./CartesianGrid-czo8Ftqz.js";import{X as c}from"./XAxis-Bf4ynbJR.js";import{Y as y}from"./YAxis-CwPevhjH.js";import{S as h}from"./Scatter-UQEjo-Tz.js";import{E as e}from"./ErrorBar-CI2oyvsi.js";import{T as u}from"./Tooltip-DeYQwcvX.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CeZjsZoE.js";import"./zIndexSlice-FSdM67Ux.js";import"./resolveDefaultProps-DJ4tBTvo.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-x2YliAKT.js";import"./index-C2S4w8Fo.js";import"./index-DUGvZHlg.js";import"./axisSelectors-CFNlounj.js";import"./polarAxisSelectors-wgyznfuR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-uPU_PezM.js";import"./index-TGLGKr_s.js";import"./renderedTicksSlice-sDHLpR70.js";import"./index-CN9S2EXu.js";import"./fillDefinitions-D0F6uwJH.js";import"./CartesianChart-B2arQoUs.js";import"./chartDataContext-QCP4ZWYq.js";import"./CategoricalChart-DPszxidx.js";import"./CartesianAxis-rfD6HB5a.js";import"./tags-1ets24TJ.js";import"./Layer-BiarzgQN.js";import"./Text-BGRKIhZS.js";import"./ZIndexLayer-B0NLziHC.js";import"./Label-hpJXxN3O.js";import"./types-DgKGlQQU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-VIjggxo6.js";import"./activeStyles-D4GeFPsi.js";import"./useAnimationId-DZ5LZHI_.js";import"./Curve-7mh0UNhW.js";import"./step-DsWExjLx.js";import"./path-BBMZd4YL.js";import"./tooltipContext-Cvu2H7ho.js";import"./Symbols-5C7_4E5H.js";import"./symbol-C9BRjl__.js";import"./ActiveShapeUtils-CF3mgZmu.js";import"./ErrorBarContext-xtoUtmal.js";import"./SetGraphicalItem-YpwPTPQ8.js";import"./useEffectiveDataKey-BZSZ9s_y.js";import"./CSSTransitionAnimate-DQ7rPChj.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CLtMRNrG.js";import"./Rectangle-DtOUvYLw.js";import"./Sector-CmSmDuyY.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
