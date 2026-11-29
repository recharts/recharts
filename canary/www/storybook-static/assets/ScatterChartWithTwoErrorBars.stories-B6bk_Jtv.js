import{R as r}from"./iframe-Ci0SbxL1.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-BsIrpI8W.js";import{C as d}from"./CartesianGrid-CtE5LJFX.js";import{X as c}from"./XAxis-lXVpcdL_.js";import{Y as y}from"./YAxis-DrfK8opl.js";import{S as h}from"./Scatter-5KEMRDK_.js";import{E as e}from"./ErrorBar-D9plklcl.js";import{T as u}from"./Tooltip-Bq97AsGy.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BbzhZTQk.js";import"./zIndexSlice-Dc5NTPb-.js";import"./resolveDefaultProps-DlDdOAOd.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Bwgt0U7_.js";import"./index-Bf9xwcAz.js";import"./index-CDaOesY1.js";import"./axisSelectors-Icf_7UbH.js";import"./polarAxisSelectors-QgW26bOF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CJgxpDQ6.js";import"./index-DQW2z4d_.js";import"./index-CMpX3R_8.js";import"./renderedTicksSlice-CtkpaDGd.js";import"./index-LfDdl98h.js";import"./fillDefinitions-CL0bqzBS.js";import"./CartesianChart-Ca9M-EjG.js";import"./chartDataContext-BSNlWD0r.js";import"./CategoricalChart-BKLDMkO5.js";import"./CartesianAxis-KXIh7UdN.js";import"./Layer-p1PR4-xs.js";import"./Text-sjIB-M7z.js";import"./ZIndexLayer-DBMKnfZP.js";import"./Label-BJgiJaqx.js";import"./types-B-KzsPJL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-C_lEgU9m.js";import"./activeStyles-BRiCUxeh.js";import"./useAnimationId-DiF8E3eS.js";import"./Curve-B9xjoc0g.js";import"./step-CabOX8bn.js";import"./path-BBMZd4YL.js";import"./tooltipContext-Bb-oxe9a.js";import"./Symbols-ClLVqWx0.js";import"./symbol-sbq98L93.js";import"./ActiveShapeUtils-B6ie2uje.js";import"./ErrorBarContext-FaOTdZHF.js";import"./SetGraphicalItem-DfXSrpOr.js";import"./useEffectiveDataKey-X6_5O-o9.js";import"./CSSTransitionAnimate-CwNrwhxl.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-DpqffFFY.js";import"./uniqBy-BEGVuYzU.js";import"./iteratee-BVjn98sy.js";import"./isArguments-yB-y1yaH.js";import"./Cross-i7DLxXpI.js";import"./Rectangle-DFNtr00H.js";import"./Sector-DceWDsUo.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
