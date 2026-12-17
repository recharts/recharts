import{R as t}from"./iframe-ClfZGAGh.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-ia1be_9Y.js";import{R as l}from"./zIndexSlice-DzENNL4S.js";import{C as x}from"./ComposedChart-C1nAIbT1.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BLBXhdT2.js";import{L as a}from"./Line-Cdn6bplE.js";import{X as c}from"./XAxis-DCjGjlyK.js";import{T as g}from"./Tooltip-CGrQekoz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DZoHM_QC.js";import"./get-DkFe6FfX.js";import"./Label-D_6lcXmE.js";import"./Text-QHAWJGml.js";import"./ZIndexLayer-B08esXM-.js";import"./index--vDfkxhL.js";import"./index-BaLTIQJe.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DL9zz0kC.js";import"./redux-toolkit.esm-BylWotDw.js";import"./axisSelectors-D6JpzjkB.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DLsZwyxR.js";import"./tags-1ets24TJ.js";import"./Layer-D3LppnWB.js";import"./types-BFL--gMN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BLhop1xE.js";import"./index-BsiJjJfG.js";import"./index-BSFR9wmR.js";import"./RechartsWrapper-BPh3g9zC.js";import"./index-Bm7DGHMG.js";import"./fillDefinitions-BVFAy2S9.js";import"./CartesianChart-CMrkHmmG.js";import"./chartDataContext-DbOyPIln.js";import"./CategoricalChart-D1bJuJK8.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-VkQ1aJIR.js";import"./Rectangle-DpdmFUo9.js";import"./useAnimationId-4aAS0O00.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BSWFCS3p.js";import"./tooltipContext-CjjUuL1O.js";import"./ErrorBarContext-DLeIDzIf.js";import"./activeStyles-WEVo2V_H.js";import"./SetGraphicalItem-DoDjfM1g.js";import"./getZIndexFromUnknown-DLVHOSjD.js";import"./useEffectiveDataKey-C0CJACFE.js";import"./getMaxDotSize-DtcP7uwa.js";import"./Curve-DBJGg72b.js";import"./step-GPbOK6PF.js";import"./path-BBMZd4YL.js";import"./ActivePoints-C1jTqLsA.js";import"./Dot-De6zQyGd.js";import"./Symbols-CdMWOvUM.js";import"./symbol-DczwyY8m.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BN_i3ftz.js";import"./Sector-B0Wdmr9A.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
