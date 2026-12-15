import{R as t}from"./iframe-dYBgO_Iy.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-C9v02C4j.js";import{R as l}from"./zIndexSlice-4p5HS_po.js";import{C as x}from"./ComposedChart-DKX7gXla.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Dcf6D1l4.js";import{L as a}from"./Line-DkiSMZXh.js";import{X as c}from"./XAxis-DsX4ZXhM.js";import{T as g}from"./Tooltip-B0PKQ3TR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CpwkwYaZ.js";import"./get-DkFe6FfX.js";import"./Label-CePTqmoN.js";import"./Text-CjNn0E8m.js";import"./ZIndexLayer-D5uR-9FC.js";import"./index-tCA4JWly.js";import"./index-Dpkpeymp.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DK3fntwS.js";import"./redux-toolkit.esm-DlKHFfAs.js";import"./axisSelectors-BmbZpWyf.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CnjRJJMy.js";import"./tags-1ets24TJ.js";import"./Layer-D_bWLTgy.js";import"./types-DADdezU5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BLz9KJXB.js";import"./index-CRnwRvMx.js";import"./index-Ck7NfUXp.js";import"./RechartsWrapper-C5Z_Ve5q.js";import"./index-BgtsyIa6.js";import"./fillDefinitions-Cy1dzaTX.js";import"./CartesianChart-D8YWhH9w.js";import"./chartDataContext-D2GHFbyt.js";import"./CategoricalChart-BjfwnvJF.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BK0Vct4E.js";import"./Rectangle-DVGVZ0p2.js";import"./useAnimationId-Dxis5mv-.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DW7w4DS9.js";import"./tooltipContext-C4el1OEo.js";import"./ErrorBarContext-DFSRcx8V.js";import"./activeStyles-BKgL6wrs.js";import"./SetGraphicalItem-DnjScGZk.js";import"./getZIndexFromUnknown-CvvViX03.js";import"./useEffectiveDataKey-CJN-7_jr.js";import"./getRadiusAndStrokeWidthFromDot-DQjkBp5f.js";import"./Curve-DnMj-gtD.js";import"./step-gByv0TVF.js";import"./path-BBMZd4YL.js";import"./ActivePoints-NjzjdAXK.js";import"./Dot-CUH-1p4t.js";import"./Symbols-Xz84Mwab.js";import"./symbol-sUDWFv_L.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CzyGitO1.js";import"./Sector-CS2PgUl-.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
