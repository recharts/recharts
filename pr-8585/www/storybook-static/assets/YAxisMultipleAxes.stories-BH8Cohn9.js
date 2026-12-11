import{R as t}from"./iframe-Dyt_QbkA.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BYtD6eSc.js";import{R as l}from"./zIndexSlice-DNxkzd79.js";import{C as x}from"./ComposedChart-BNpdryK0.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-HHD_ke8f.js";import{L as a}from"./Line-BqheZBoF.js";import{X as c}from"./XAxis-Dj9VPzsX.js";import{T as g}from"./Tooltip-BViIZuvd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DEUFXFpP.js";import"./get-DkFe6FfX.js";import"./Label-CJ4GZIlc.js";import"./Text-kSJ17DqL.js";import"./ZIndexLayer-Buy5B2c2.js";import"./index-DDeEtdT1.js";import"./index-BVxPVNDb.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BBUS-fCO.js";import"./redux-toolkit.esm-DDiQhSLi.js";import"./axisSelectors-sKzdmKaU.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-B5Q1DENx.js";import"./tags-1ets24TJ.js";import"./Layer-B4EOol-W.js";import"./types-DbFCsF4M.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-bnzsxvbl.js";import"./index-DrYbbaru.js";import"./index-CGMCBYBl.js";import"./RechartsWrapper-40v_iH86.js";import"./index-CV3VEnRW.js";import"./fillDefinitions-DvXcEfYo.js";import"./CartesianChart-C1va3cOc.js";import"./chartDataContext-c59IpMHB.js";import"./CategoricalChart-oVW5zCI5.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CHYNEsgq.js";import"./Rectangle-BlcbLKzA.js";import"./useAnimationId-Bf4fdX0M.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BD-XIS_J.js";import"./tooltipContext-R5KVMz8i.js";import"./ErrorBarContext-CBg5taTe.js";import"./activeStyles-DfIK1zsw.js";import"./SetGraphicalItem-D9IzQ4no.js";import"./getZIndexFromUnknown-h3tengf4.js";import"./useEffectiveDataKey-BBsNh3E2.js";import"./getRadiusAndStrokeWidthFromDot-BGRA7K3y.js";import"./Curve-BSqB1_PG.js";import"./step-D-wSg3ld.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DhVxQilR.js";import"./Dot-CWMLEmFl.js";import"./Symbols-BYYTdVJT.js";import"./symbol-f7WYSxOv.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-jvkZtLu-.js";import"./Sector-C1r6xNYo.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
