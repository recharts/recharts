import{R as e}from"./iframe-B_nll4Oq.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BQs1kM8N.js";import{R as h}from"./zIndexSlice-D8szlU2Q.js";import{C as g}from"./ComposedChart-qqdHvkE_.js";import{L as x}from"./Line-QRw0V7xY.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-D8aCn-e0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dj40K6lZ.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-CTD1HNya.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-juQZlVn5.js";import"./index-DqYjmyuI.js";import"./index-C9Hlw0l2.js";import"./Layer-D8ksJXKW.js";import"./Text-Dq7UNNQE.js";import"./ZIndexLayer-B5MDS8QK.js";import"./Label-Dq1ARsxx.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CdjT7y4u.js";import"./types-CYRkbHnY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Cbt5JpjU.js";import"./index-DEmHmeIX.js";import"./index-DRsBtIKv.js";import"./axisSelectors-BMr9kRGu.js";import"./RechartsWrapper-GfX8J1HA.js";import"./index-Cj262hKb.js";import"./fillDefinitions-CQ68mGvj.js";import"./CartesianChart-BOfU25Ri.js";import"./chartDataContext-I6j3dPxk.js";import"./CategoricalChart-3TV28ua7.js";import"./useIsDotOffScreen-BXk49ZRB.js";import"./dataEntryStyles-QQJKEWRD.js";import"./Curve-Dw3-yyaB.js";import"./step-CzOuqI6B.js";import"./path-BBMZd4YL.js";import"./useAnimationId-C3bOMqlO.js";import"./ActivePoints-BBl-20_x.js";import"./Dot-D_1YJqZz.js";import"./Symbols-D4eA6DeH.js";import"./symbol-X4yqBvyP.js";import"./activeStyles-CwTEgsdT.js";import"./ErrorBarContext-wwbCVxLW.js";import"./SetGraphicalItem-C8H8PW8R.js";import"./ActiveShapeUtils-QlhTl40R.js";import"./useEffectiveDataKey-DOR49qlY.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-9Uk0zA0N.js";import"./Rectangle-WCc0WWWJ.js";import"./util-Dxo8gN5i.js";import"./Sector-EFq89GnN.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
