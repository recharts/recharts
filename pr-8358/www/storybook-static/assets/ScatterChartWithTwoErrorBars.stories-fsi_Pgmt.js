import{R as r}from"./iframe-CyvoaI2f.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-DxlJ4PVj.js";import{C as d}from"./CartesianGrid-DGuf_pxJ.js";import{X as c}from"./XAxis-O1fRNMI6.js";import{Y as y}from"./YAxis-vhqD3-qA.js";import{S as h}from"./Scatter-BFQ8oPD6.js";import{E as e}from"./ErrorBar-BPjC_pN8.js";import{T as u}from"./Tooltip-Djw0U10_.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Ivm-EEpG.js";import"./zIndexSlice-CGdKvN4K.js";import"./resolveDefaultProps-B3P8KgWf.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BqO2-zUB.js";import"./index-DbPkahKc.js";import"./index-CEkrjN3B.js";import"./axisSelectors-BEIGaEfo.js";import"./polarAxisSelectors-BngJLi7e.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CnODAJH8.js";import"./index-DkLM7zWQ.js";import"./index-CQdWwqEM.js";import"./renderedTicksSlice-DBzrDIdk.js";import"./index-BH-KSbeg.js";import"./fillDefinitions-2Zv1ZAWC.js";import"./CartesianChart-Blj9tGXq.js";import"./chartDataContext-DFHOgXkE.js";import"./CategoricalChart-C9EtXMgw.js";import"./CartesianAxis-_1UlOf_k.js";import"./Layer-CYobZGeM.js";import"./Text-C43DqgnQ.js";import"./ZIndexLayer-C9S8FOQB.js";import"./Label-CkoehWAX.js";import"./types-BBMl7UTi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-BFDD8TpH.js";import"./activeStyles-zCSCKdVv.js";import"./useAnimationId-B-7ZAcIp.js";import"./Curve-DMVxi_K9.js";import"./step-9SMXsRB3.js";import"./path-BBMZd4YL.js";import"./tooltipContext-BX4VHI4N.js";import"./Symbols-DkFMCqQM.js";import"./symbol-DiVMVHG8.js";import"./ActiveShapeUtils-BJVSDH9z.js";import"./ErrorBarContext-DbtUG1lq.js";import"./SetGraphicalItem-gL808_3Y.js";import"./useEffectiveDataKey-RWOyBAqL.js";import"./CSSTransitionAnimate-BxrDBql-.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-BLwZu9Pi.js";import"./uniqBy-CXaoZRw4.js";import"./iteratee-CFhSzKlO.js";import"./isArguments-yB-y1yaH.js";import"./Cross-BDyYUXpo.js";import"./Rectangle-BKpTv3U4.js";import"./Sector-CtIiAnux.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
