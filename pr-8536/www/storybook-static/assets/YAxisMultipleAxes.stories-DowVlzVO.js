import{R as t}from"./iframe-DdNTVySf.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CCONlRzD.js";import{R as l}from"./zIndexSlice-B75EmlFU.js";import{C as x}from"./ComposedChart-DABe_sxy.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DsyyhNvP.js";import{L as a}from"./Line-BwH9dXWz.js";import{X as c}from"./XAxis-CC_E6ZTb.js";import{T as g}from"./Tooltip-B0psVfuU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BWh86op4.js";import"./get-DkFe6FfX.js";import"./Label-dP-Z6EDH.js";import"./Text-B4QiGuBt.js";import"./ZIndexLayer-D-YL8Oac.js";import"./index-BZt-x17V.js";import"./index-ChwFoEmJ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-nyF1VozD.js";import"./redux-toolkit.esm-vaxQUMJJ.js";import"./axisSelectors-DWS6TQ7j.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-YapXOHVW.js";import"./tags-1ets24TJ.js";import"./Layer-CJYG2dm4.js";import"./types--KO_cG4f.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BCUQiGlZ.js";import"./index-DnapfXhe.js";import"./index-Bg9H7kj0.js";import"./RechartsWrapper-DDcnYx5T.js";import"./index-or_NA0NR.js";import"./fillDefinitions-Cqc1Y-sB.js";import"./CartesianChart-B7LcaA2Z.js";import"./chartDataContext-DHAEZ5am.js";import"./CategoricalChart-j-CZBfiB.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CWGipcp_.js";import"./Rectangle-CjQqSfqD.js";import"./useAnimationId-CWtjqqtC.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C87CFS_M.js";import"./tooltipContext-BvCm3nx9.js";import"./ErrorBarContext-DJ8t2Fpn.js";import"./activeStyles-Be80dC9R.js";import"./SetGraphicalItem-BEN8N4-p.js";import"./getZIndexFromUnknown-DwLFM8n7.js";import"./useEffectiveDataKey-BhwIma1g.js";import"./getRadiusAndStrokeWidthFromDot-BRMccIrf.js";import"./Curve-RGQkZn57.js";import"./step-NhWkRdQk.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CJiUnYfw.js";import"./Dot-CIIFl6qt.js";import"./Symbols-DHwQ53Sh.js";import"./symbol-XaAd_tJ6.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CYjcjyTo.js";import"./Sector-DI-WaOVv.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
