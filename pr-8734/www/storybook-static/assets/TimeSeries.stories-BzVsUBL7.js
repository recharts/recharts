import{R as e}from"./iframe-D7h_Z_ht.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BO1YbX5l.js";import{R as h}from"./zIndexSlice-BUAQQWe7.js";import{C as g}from"./ComposedChart-BKeHqjVD.js";import{L as x}from"./Line-CCBsqJUI.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-DqqUIcNQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-5YcygvNu.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-J6_-Ib0M.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-DZwfrWqz.js";import"./index-CFyNdwoc.js";import"./index-Cc0w0nkG.js";import"./Layer-CfCsBtVj.js";import"./Text-CfLM8vWI.js";import"./ZIndexLayer-ChB-7KyC.js";import"./Label-DiRGns98.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-OaqRT5wJ.js";import"./types-Dr2q8w79.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DMY97LEA.js";import"./index-CgAc3wko.js";import"./index-CGfMGVR1.js";import"./axisSelectors-CjAHlDKA.js";import"./RechartsWrapper-CyS-IfNI.js";import"./index-CEyZxilJ.js";import"./fillDefinitions-BuTK_EUu.js";import"./CartesianChart-RMGafVa_.js";import"./chartDataContext-BXrR5q5s.js";import"./CategoricalChart-DIKVAXtb.js";import"./useIsDotOffScreen-7dIOFjZ5.js";import"./dataEntryStyles-NTgeWeh4.js";import"./Curve-CEgayIHl.js";import"./step-D98C0ftq.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DPOUMplt.js";import"./ActivePoints-BJR9i3kt.js";import"./Dot-a2WoAui-.js";import"./Symbols-DmM_6TIV.js";import"./symbol-1ga8E9gZ.js";import"./activeStyles-DP355ZS2.js";import"./ErrorBarContext-BkkQ4wxk.js";import"./SetGraphicalItem-DUUdsTB-.js";import"./ActiveShapeUtils-7b8jK7rB.js";import"./useEffectiveDataKey-DrLN8Pz_.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Dl-PSZ0J.js";import"./Rectangle-BDidp7q7.js";import"./util-Dxo8gN5i.js";import"./Sector-Bv3PGfuw.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,It as __namedExportsOrder,Ht as default};
