import{R as t}from"./iframe-BzgKEwhb.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DcuHJEGT.js";import{R as l}from"./zIndexSlice-CWAGUkAq.js";import{C as x}from"./ComposedChart-Dux7szts.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BxlWwogx.js";import{L as a}from"./Line-C4z58TYp.js";import{X as c}from"./XAxis-De6FTZ2y.js";import{T as g}from"./Tooltip-Chnxx9r7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CE1_p5bd.js";import"./get-DkFe6FfX.js";import"./Label-CfOV_puI.js";import"./Text-B09C92r2.js";import"./ZIndexLayer-Cx3U76Ry.js";import"./index-C_4xm7Mp.js";import"./index-FLxcZdvu.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BHIxFa51.js";import"./redux-toolkit.esm-D1ndK_cd.js";import"./axisSelectors-Rszag51z.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BPnO_eol.js";import"./tags-1ets24TJ.js";import"./Layer-D6M9gH1C.js";import"./types-zcwJZOiV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CLT4b79e.js";import"./index-NrMlH5KJ.js";import"./index-CmderH_m.js";import"./RechartsWrapper-DVJr0j6P.js";import"./index-DVvPtIbM.js";import"./fillDefinitions-B96j-4J2.js";import"./CartesianChart-D3CuJ1n9.js";import"./chartDataContext-C8SLl799.js";import"./CategoricalChart-CSSBCepN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CG9I44gj.js";import"./Rectangle-C8vFgVPx.js";import"./useAnimationId-CB2saSGJ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D-kmlPHy.js";import"./tooltipContext-tkJeP4BI.js";import"./ErrorBarContext-JqEUacO_.js";import"./activeStyles-DENN3CJP.js";import"./SetGraphicalItem--9vUxmSu.js";import"./getZIndexFromUnknown-C-0SW7Lx.js";import"./useEffectiveDataKey-D7pMUO0s.js";import"./getRadiusAndStrokeWidthFromDot-BBg_JKPb.js";import"./Curve-CbxZBeaH.js";import"./step-ldFD3-jw.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CdwPfVKk.js";import"./Dot-TtvTI-qO.js";import"./Symbols-B2BEC6Na.js";import"./symbol-B0m3QoYH.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Ie-6erU7.js";import"./Sector-D3X4FbJa.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
