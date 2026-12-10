import{R as t}from"./iframe-w9uUcoNk.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-3Bp_p2j-.js";import{R as l}from"./zIndexSlice-UMGhMU1y.js";import{C as x}from"./ComposedChart-DYvrn4-x.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DxOPY8Ru.js";import{L as a}from"./Line-C3HL-hTk.js";import{X as c}from"./XAxis-DrqBYEFb.js";import{T as g}from"./Tooltip-B7YsohAK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BO6DRmFD.js";import"./get-DkFe6FfX.js";import"./Label-OnY-iEki.js";import"./Text-DY3fR77E.js";import"./ZIndexLayer-Cf9xMtBD.js";import"./index-B4KylwHn.js";import"./index-DRTo_VhI.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CCbDytFC.js";import"./redux-toolkit.esm--0GDSADe.js";import"./axisSelectors-CrWcjGnA.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-i5K-rFLi.js";import"./tags-1ets24TJ.js";import"./Layer-CWCH9YSe.js";import"./types-5fzqhFQ4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B_N4tGjj.js";import"./index-CY7fEEMt.js";import"./index-DOCQc40c.js";import"./RechartsWrapper-I8DBOn1k.js";import"./index-CzvtJJxi.js";import"./fillDefinitions-CZ-PqotW.js";import"./CartesianChart-DdhGzr2z.js";import"./chartDataContext-BlBgw-tK.js";import"./CategoricalChart-DFq0i0FX.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-maROXGfp.js";import"./Rectangle-4itR3b8w.js";import"./useAnimationId-AW786eAu.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BsTYqOFc.js";import"./tooltipContext-B0PWyFdh.js";import"./ErrorBarContext-DxvRMKO7.js";import"./activeStyles-DyUPmDkI.js";import"./SetGraphicalItem-BMQyT1Sl.js";import"./getZIndexFromUnknown-FJI_D0ja.js";import"./useEffectiveDataKey-UdvR7d2R.js";import"./getRadiusAndStrokeWidthFromDot-BxxS9thP.js";import"./Curve-BcloGtXr.js";import"./step-TimuL32p.js";import"./path-BBMZd4YL.js";import"./ActivePoints-9_bHzaYp.js";import"./Dot-CvO78gQA.js";import"./Symbols-05L-YrEg.js";import"./symbol-D3_668z4.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CNEVnuvE.js";import"./Sector-BGdi5UMd.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
