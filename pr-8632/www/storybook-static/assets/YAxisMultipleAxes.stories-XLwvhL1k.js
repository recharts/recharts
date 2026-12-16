import{R as t}from"./iframe-D7HQm5gu.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CgxuqT-I.js";import{R as l}from"./zIndexSlice-Bizxl71f.js";import{C as x}from"./ComposedChart-ClMHLPIX.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CTfDk75f.js";import{L as a}from"./Line-B6bhG7S-.js";import{X as c}from"./XAxis-LLcgxBtL.js";import{T as g}from"./Tooltip-UbCr4Nop.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ch1v2l1s.js";import"./get-DkFe6FfX.js";import"./Label-Btkvk_pp.js";import"./Text-XHHTUD7V.js";import"./ZIndexLayer-DrUEjs16.js";import"./index-oaUTTSVn.js";import"./index-BbIwdpRk.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B1gM04Rj.js";import"./redux-toolkit.esm-DZjuwEdY.js";import"./axisSelectors-BHDZJCOo.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-ClNcb_xb.js";import"./tags-1ets24TJ.js";import"./Layer-fwIj13xl.js";import"./types-C8O-i4qI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-PpbvF341.js";import"./index-C4k7cmok.js";import"./index-xQDLhQms.js";import"./RechartsWrapper-DLzmnOXa.js";import"./index-DhSh4TDi.js";import"./fillDefinitions-CDvuUuPU.js";import"./CartesianChart-SKRelaAU.js";import"./chartDataContext-v4Qim9MT.js";import"./CategoricalChart-DTQUmmdu.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DYIHTe9B.js";import"./Rectangle-CBzTLm8e.js";import"./useAnimationId-Cdfvtqv6.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CAx73OSd.js";import"./tooltipContext-CQwcFk3Y.js";import"./ErrorBarContext-BUWgew1Y.js";import"./activeStyles-BHsQvkv_.js";import"./SetGraphicalItem-C9XHBDRl.js";import"./getZIndexFromUnknown-DX334JTD.js";import"./useEffectiveDataKey-BvdrB8IV.js";import"./getMaxDotSize-BGvNHez7.js";import"./Curve-DCvmjK1l.js";import"./step-CPwsTQjE.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DK6FzUa_.js";import"./Dot-CWq-n3Zc.js";import"./Symbols-DRDFuZat.js";import"./symbol-f_y0cRx_.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Dybu-rP3.js";import"./Sector-DMy6ykiH.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
