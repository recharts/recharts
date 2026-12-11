import{R as t}from"./iframe-BWevS_TS.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CECXExmK.js";import{R as l}from"./zIndexSlice-DG8K53HJ.js";import{C as x}from"./ComposedChart-Bc1aOZtZ.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B5PDDKHb.js";import{L as a}from"./Line-Ctgg01pm.js";import{X as c}from"./XAxis-Cdt1K1s0.js";import{T as g}from"./Tooltip-B--ikcge.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BPdx5XS0.js";import"./get-DkFe6FfX.js";import"./Label-vyM9HoKP.js";import"./Text-bBLBVtCi.js";import"./ZIndexLayer-DuGq1c5M.js";import"./index-Crgmincx.js";import"./index-BmkroOeY.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B8CbKkkI.js";import"./redux-toolkit.esm-pXEDhFJ4.js";import"./axisSelectors-D8B5ult-.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-85TXM9Ef.js";import"./tags-1ets24TJ.js";import"./Layer-1eodbSP9.js";import"./types-B6ki1BYM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-OiutOfMP.js";import"./index-mFe1MuNo.js";import"./index-CIzUMCg5.js";import"./RechartsWrapper-D1ytBsdG.js";import"./index-C7741B9s.js";import"./fillDefinitions-DNSYyZx_.js";import"./CartesianChart-C3Ixkxoa.js";import"./chartDataContext-BgMqUNJw.js";import"./CategoricalChart-CXfN0p8Q.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Da-oL8hN.js";import"./Rectangle-DXt_4f5p.js";import"./useAnimationId-kJe4Q-Qc.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DnUjUbfs.js";import"./tooltipContext-D4wtU21U.js";import"./ErrorBarContext-CnDhT8Gs.js";import"./activeStyles-BG5QYXNK.js";import"./SetGraphicalItem-z1Bsj6eT.js";import"./getZIndexFromUnknown-CM_0UA_i.js";import"./useEffectiveDataKey-Bh6VsBT0.js";import"./getRadiusAndStrokeWidthFromDot-B5koWCJZ.js";import"./Curve-02k30vdm.js";import"./step-BtHg_Zm_.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BbX7xMR9.js";import"./Dot-2S3QW1nT.js";import"./Symbols-Bf8aFiWX.js";import"./symbol-Cb1CAbb7.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CHp4kWvZ.js";import"./Sector-c2odz8Dt.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
