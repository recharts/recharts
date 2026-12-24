import{R as r}from"./iframe-CI4iyica.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-CsnrhxcK.js";import{C as d}from"./CartesianGrid-DLEjtoKH.js";import{X as c}from"./XAxis-CINE8Eoi.js";import{Y as y}from"./YAxis-DjSBV_vL.js";import{S as h}from"./Scatter-C3Wnl8b5.js";import{E as e}from"./ErrorBar-CgxK8X-q.js";import{T as u}from"./Tooltip-CWn77LOn.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-ZbS26mdM.js";import"./zIndexSlice-qOJEUn39.js";import"./resolveDefaultProps-srhr2y0C.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dw5ZW75S.js";import"./index-C820_adH.js";import"./index-CIw3czyz.js";import"./axisSelectors-ox5R-0yr.js";import"./polarAxisSelectors-DyMBQ1Fp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BC6qPvh3.js";import"./index-CFjfEa6Y.js";import"./renderedTicksSlice-AFoRVC8a.js";import"./index-D4PT38uQ.js";import"./fillDefinitions-UiuDyAT5.js";import"./CartesianChart-CKnCa6w0.js";import"./chartDataContext-Be4msZ70.js";import"./CategoricalChart-CbGDyGXO.js";import"./CartesianAxis-Bh1hB0_l.js";import"./tags-1ets24TJ.js";import"./Layer-BpvT4k6Z.js";import"./Text-D5Ex4cOd.js";import"./ZIndexLayer-Ci2K6qeh.js";import"./Label-Kyz10qCs.js";import"./types-u9rwuA6s.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-JI_gDZ4k.js";import"./tooltipContext-DTl4eDVn.js";import"./Curve-CNVcLTB2.js";import"./step-CpOVUhWH.js";import"./path-BBMZd4YL.js";import"./Symbols-D5PZYmPK.js";import"./symbol-ChxBkbFk.js";import"./ActiveShapeUtils-CvB4POn4.js";import"./ErrorBarContext-CZMuZQdG.js";import"./activeStyles-CC3G9KDp.js";import"./useAnimationId-BaecgGHD.js";import"./SetGraphicalItem-BE88Rpeg.js";import"./useEffectiveDataKey-CAtjhEaj.js";import"./CSSTransitionAnimate-DmV1CwFW.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CZffDXdm.js";import"./Rectangle-P5KkurTz.js";import"./Sector-1aIc6wS-.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
